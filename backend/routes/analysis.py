"""API routes for meeting analysis."""
from __future__ import annotations

import asyncio
import json
import logging
import uuid
from datetime import datetime, timezone
from typing import Any, Dict

from fastapi import APIRouter, HTTPException, Request
from sse_starlette.sse import EventSourceResponse

from models.schemas import AnalyzeRequest, AnalyzeResponse, MeetingListItem
from services.llm_service import LLMService
from analysis_engine.transcript_parser import parse_transcript
from analysis_engine.analysis_orchestrator import analyze_meeting
from analysis_engine.report_assembler import assemble_report

logger = logging.getLogger("thirdeye.routes")
router = APIRouter(prefix="/api", tags=["analysis"])

# In-memory store for SSE events (per meeting_id)
_sse_queues: Dict[str, asyncio.Queue] = {}
_meetings_store: Dict[str, Dict[str, Any]] = {}


@router.post("/analyze", response_model=AnalyzeResponse)
async def start_analysis(req: AnalyzeRequest):
    """Start a new meeting analysis. Returns meeting_id for SSE connection."""
    meeting_id = str(uuid.uuid4())[:12]

    # Create SSE queue for this meeting
    _sse_queues[meeting_id] = asyncio.Queue()

    # Start analysis in background
    asyncio.create_task(_run_analysis(meeting_id, req))

    return AnalyzeResponse(meeting_id=meeting_id, status="started")


@router.get("/analyze/{meeting_id}/stream")
async def stream_analysis(meeting_id: str, request: Request):
    """SSE endpoint that streams analyst progress and results."""
    if meeting_id not in _sse_queues:
        raise HTTPException(status_code=404, detail="Meeting not found")

    queue = _sse_queues[meeting_id]

    async def event_generator():
        try:
            while True:
                # Check if client disconnected
                if await request.is_disconnected():
                    break

                try:
                    event = await asyncio.wait_for(queue.get(), timeout=1.0)
                except asyncio.TimeoutError:
                    # Send keepalive
                    yield {"event": "ping", "data": ""}
                    continue

                yield {
                    "event": event["event"],
                    "data": json.dumps(event["data"]) if isinstance(event["data"], (dict, list)) else str(event["data"]),
                }

                # If this is the final event, break
                if event["event"] in ("complete", "error"):
                    break
        finally:
            # Cleanup queue
            _sse_queues.pop(meeting_id, None)

    return EventSourceResponse(event_generator())


@router.get("/meetings")
async def list_meetings():
    """List all stored meetings."""
    result = []
    for mid, data in _meetings_store.items():
        report = data.get("report")
        if report:
            meta = report.get("transcriptMeta", {})
            result.append({
                "id": mid,
                "created_at": data.get("created_at", ""),
                "participant_count": meta.get("totalSpeakers", 0),
                "participants": meta.get("speakers", []),
                "key_insight": report.get("executiveSummary", "")[:200],
            })
    return result


@router.get("/meetings/{meeting_id}")
async def get_meeting(meeting_id: str):
    """Get a stored meeting report."""
    if meeting_id not in _meetings_store:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return _meetings_store[meeting_id].get("report")


@router.delete("/meetings/{meeting_id}")
async def delete_meeting(meeting_id: str):
    """Delete a stored meeting."""
    if meeting_id in _meetings_store:
        del _meetings_store[meeting_id]
    return {"status": "deleted"}


# ── Background analysis task ───────────────────────────────────────────

async def _run_analysis(meeting_id: str, req: AnalyzeRequest):
    """Background task that runs the full analysis pipeline."""
    queue = _sse_queues.get(meeting_id)
    if not queue:
        return

    try:
        # Parse transcript
        await queue.put({"event": "status", "data": {"phase": "parsing", "message": "Parsing transcript..."}})
        transcript, meta = parse_transcript(req.transcript)

        if not transcript:
            await queue.put({"event": "error", "data": {"message": "Could not parse transcript. No speaker turns found."}})
            return

        await queue.put({
            "event": "parsed",
            "data": {
                "speakers": meta.speakers,
                "total_turns": meta.total_turns,
                "total_words": meta.total_words,
                "format": meta.format.value,
            },
        })

        # Configure LLM
        llm = LLMService(
            provider=req.provider,
            model=req.model,
            api_key=req.api_key,
            ollama_base_url="http://localhost:11434",
        )

        # Callbacks for SSE streaming
        async def on_started(analyst_id: str):
            await queue.put({
                "event": "analyst_started",
                "data": {"analyst_id": analyst_id},
            })

        async def on_completed(analyst_id: str, result: Dict):
            await queue.put({
                "event": "analyst_completed",
                "data": {
                    "analyst_id": analyst_id,
                    "key_insight": result.get("key_insight", ""),
                },
            })

        # Run analysis
        results = await analyze_meeting(
            transcript, meta, llm,
            on_analyst_started=on_started,
            on_analyst_completed=on_completed,
        )

        # Assemble report
        await queue.put({"event": "status", "data": {"phase": "assembling", "message": "Assembling intelligence report..."}})
        report = assemble_report(meeting_id, transcript, meta, results)

        # Store
        _meetings_store[meeting_id] = {
            "report": report,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }

        # Send complete event with full report
        await queue.put({"event": "complete", "data": report})

    except Exception as e:
        logger.exception("Analysis failed for meeting %s", meeting_id)
        await queue.put({"event": "error", "data": {"message": str(e)}})
