"""Parses meeting transcripts from various formats into structured entries."""
from __future__ import annotations

import re
from typing import List, Optional, Tuple

from models.schemas import SpeakerMeta, TranscriptEntry, TranscriptMeta
from models.enums import TranscriptFormat


def detect_format(text: str) -> TranscriptFormat:
    """Detect the transcript format."""
    if text.strip().startswith("WEBVTT"):
        return TranscriptFormat.VTT
    first_lines = text.split("\n")[:5]
    joined = " ".join(first_lines)
    if re.search(r"\d+:\d+:\d+", joined) and "Transcript" in joined:
        return TranscriptFormat.GOOGLE_MEET
    if "otter.ai" in text.lower()[:500]:
        return TranscriptFormat.OTTER
    if re.search(r"^[A-Za-z][A-Za-z\s]{1,30}:\s*.+", text, re.MULTILINE):
        return TranscriptFormat.PLAIN
    return TranscriptFormat.GENERIC


def parse_plain_text(text: str) -> List[Tuple[str, str]]:
    """Parse 'Speaker Name: dialogue' format."""
    entries = []
    current_speaker = None
    current_text = []

    for line in text.split("\n"):
        line = line.strip()
        if not line:
            if current_speaker and current_text:
                entries.append((current_speaker, " ".join(current_text)))
                current_speaker = None
                current_text = []
            continue

        match = re.match(r"^([A-Za-z][A-Za-z\s.'-]{0,35}):\s*(.+)$", line)
        if match:
            if current_speaker and current_text:
                entries.append((current_speaker, " ".join(current_text)))
            current_speaker = match.group(1).strip()
            current_text = [match.group(2).strip()]
        elif current_speaker:
            current_text.append(line)

    if current_speaker and current_text:
        entries.append((current_speaker, " ".join(current_text)))

    return entries


def parse_vtt(text: str) -> List[Tuple[str, str]]:
    """Parse WebVTT format (Zoom transcripts)."""
    entries = []
    lines = text.split("\n")
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        # Look for timestamp lines
        if re.match(r"\d+:\d+:\d+\.\d+\s*-->", line):
            i += 1
            # Next line(s) are text, possibly with speaker prefix
            text_parts = []
            while i < len(lines) and lines[i].strip():
                text_parts.append(lines[i].strip())
                i += 1
            full_text = " ".join(text_parts)
            # Try to extract speaker
            speaker_match = re.match(r"^<v\s+([^>]+)>(.+)$", full_text)
            if speaker_match:
                entries.append((speaker_match.group(1).strip(), speaker_match.group(2).strip()))
            else:
                name_match = re.match(r"^([A-Za-z][A-Za-z\s.'-]{0,35}):\s*(.+)$", full_text)
                if name_match:
                    entries.append((name_match.group(1).strip(), name_match.group(2).strip()))
                else:
                    entries.append(("Unknown", full_text))
        i += 1
    return entries


def parse_transcript(text: str) -> Tuple[List[TranscriptEntry], TranscriptMeta]:
    """Parse a transcript and return structured entries + metadata."""
    fmt = detect_format(text)

    if fmt == TranscriptFormat.VTT:
        raw_entries = parse_vtt(text)
    else:
        raw_entries = parse_plain_text(text)

    if not raw_entries:
        # Fallback: treat each non-empty line as a turn by "Unknown"
        raw_entries = [
            ("Unknown", line.strip())
            for line in text.split("\n") if line.strip()
        ]

    # Build TranscriptEntry list
    entries: List[TranscriptEntry] = []
    for idx, (speaker, t) in enumerate(raw_entries):
        entries.append(TranscriptEntry(
            id=f"entry-{idx}",
            speaker=speaker,
            text=t,
            sequence_number=idx,
            word_count=len(t.split()),
        ))

    # Compute speaker statistics
    speakers_set: dict[str, SpeakerMeta] = {}
    for entry in entries:
        if entry.speaker not in speakers_set:
            speakers_set[entry.speaker] = SpeakerMeta(name=entry.speaker)
        s = speakers_set[entry.speaker]
        s.total_words += entry.word_count
        s.total_turns += 1
        s.questions_asked += entry.text.count("?")

    # Compute average turn length
    for s in speakers_set.values():
        if s.total_turns > 0:
            s.avg_turn_length = round(s.total_words / s.total_turns, 1)

    # Interruption detection: if a speaker's turn is ≤ 5 words and
    # the next turn is a different speaker, count as an interruption for next speaker
    for i in range(len(entries) - 1):
        current = entries[i]
        nxt = entries[i + 1]
        if current.speaker != nxt.speaker and current.word_count <= 5 and i > 0:
            prev = entries[i - 1]
            if prev.speaker == current.speaker:
                # Current speaker was interrupted by next speaker
                speakers_set[nxt.speaker].interruptions_made += 1
                speakers_set[current.speaker].interruptions_received += 1

    speakers_list = list(speakers_set.keys())
    total_words = sum(e.word_count for e in entries)

    meta = TranscriptMeta(
        total_speakers=len(speakers_list),
        speakers=speakers_list,
        total_turns=len(entries),
        total_words=total_words,
        speaker_stats=speakers_set,
        format=fmt,
    )

    return entries, meta
