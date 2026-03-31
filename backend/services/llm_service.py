"""Multi-provider LLM service with structured JSON output."""
from __future__ import annotations

import json
import logging
from typing import Any, Dict, Optional

import httpx

logger = logging.getLogger("thirdeye.llm")


class LLMService:
    """Calls OpenAI, Anthropic, or Ollama for structured JSON analysis."""

    def __init__(
        self,
        provider: str = "openai",
        model: str = "gpt-4o",
        api_key: Optional[str] = None,
        ollama_base_url: str = "http://localhost:11434",
    ):
        self.provider = provider
        self.model = model
        self.api_key = api_key
        self.ollama_base_url = ollama_base_url
        self.timeout = httpx.Timeout(120.0, connect=10.0)

    async def generate_json(
        self,
        system_prompt: str,
        user_prompt: str,
        max_tokens: int = 4096,
    ) -> Dict[str, Any]:
        """Send a prompt and parse the JSON response."""
        raw = await self._call(system_prompt, user_prompt, max_tokens)
        return self._parse_json(raw)

    # ── Provider dispatch ──────────────────────────────────────────────

    async def _call(self, system: str, user: str, max_tokens: int) -> str:
        if self.provider == "openai":
            return await self._call_openai(system, user, max_tokens)
        elif self.provider == "anthropic":
            return await self._call_anthropic(system, user, max_tokens)
        elif self.provider == "ollama":
            return await self._call_ollama(system, user, max_tokens)
        raise ValueError(f"Unknown provider: {self.provider}")

    async def _call_openai(self, system: str, user: str, max_tokens: int) -> str:
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": system},
                        {"role": "user", "content": user},
                    ],
                    "max_tokens": max_tokens,
                    "temperature": 0.4,
                    "response_format": {"type": "json_object"},
                },
            )
            resp.raise_for_status()
            data = resp.json()
            return data["choices"][0]["message"]["content"]

    async def _call_anthropic(self, system: str, user: str, max_tokens: int) -> str:
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            resp = await client.post(
                "https://api.anthropic.com/v1/messages",
                headers={
                    "x-api-key": self.api_key,
                    "anthropic-version": "2023-06-01",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "max_tokens": max_tokens,
                    "system": system,
                    "messages": [{"role": "user", "content": user}],
                    "temperature": 0.4,
                },
            )
            resp.raise_for_status()
            data = resp.json()
            return data["content"][0]["text"]

    async def _call_ollama(self, system: str, user: str, max_tokens: int) -> str:
        async with httpx.AsyncClient(timeout=self.timeout) as client:
            resp = await client.post(
                f"{self.ollama_base_url}/api/chat",
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": system},
                        {"role": "user", "content": user},
                    ],
                    "stream": False,
                    "format": "json",
                    "options": {"num_predict": max_tokens, "temperature": 0.4},
                },
            )
            resp.raise_for_status()
            data = resp.json()
            return data["message"]["content"]

    # ── JSON parsing ───────────────────────────────────────────────────

    @staticmethod
    def _parse_json(text: str) -> Dict[str, Any]:
        """Parse JSON from LLM output, handling common issues."""
        text = text.strip()
        # Strip markdown code fences if present
        if text.startswith("```"):
            lines = text.split("\n")
            # Remove first and last line (code fences)
            lines = [l for l in lines if not l.strip().startswith("```")]
            text = "\n".join(lines).strip()
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            # Try to find JSON object in the text
            start = text.find("{")
            end = text.rfind("}") + 1
            if start >= 0 and end > start:
                try:
                    return json.loads(text[start:end])
                except json.JSONDecodeError:
                    pass
            logger.error("Failed to parse LLM JSON output: %s", text[:500])
            raise ValueError("LLM did not return valid JSON")
