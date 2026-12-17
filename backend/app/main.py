from __future__ import annotations

import json
import os
import re
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
KNOWLEDGE_PATH = ROOT / "knowledge.json"
KNOWLEDGE: list[dict[str, Any]] = json.loads(KNOWLEDGE_PATH.read_text(encoding="utf-8"))

app = FastAPI(title="ASN Portfolio Assistant", version="0.1.0")
origins = [item.strip() for item in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if item.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class AssistantRequest(BaseModel):
    query: str = Field(min_length=2, max_length=500)


class Source(BaseModel):
    id: str
    title: str
    excerpt: str


class AssistantResponse(BaseModel):
    answer: str
    sources: list[Source]
    mode: str


def tokens(value: str) -> set[str]:
    stop_words = {"what", "is", "the", "a", "an", "and", "for", "of", "in", "on", "to", "with", "does", "this", "that", "how", "can", "me", "show", "are", "do", "i", "it", "from", "into", "as"}
    return {part for part in re.findall(r"[a-z0-9+#.-]+", value.lower()) if len(part) > 1 and part not in stop_words}


def retrieve(query: str, limit: int = 4) -> list[dict[str, Any]]:
    query_terms = tokens(query)
    ranked: list[tuple[int, dict[str, Any]]] = []
    for document in KNOWLEDGE:
        searchable = " ".join([document["title"], document["content"], " ".join(document.get("tags", []))])
        doc_terms = tokens(searchable)
        score = len(query_terms & doc_terms)
        if query.lower() in searchable.lower():
            score += 3
        if score:
            ranked.append((score, document))
    ranked.sort(key=lambda item: item[0], reverse=True)
    return [item[1] for item in ranked[:limit]]


def ask_ollama(query: str, documents: list[dict[str, Any]]) -> str:
    base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
    model = os.getenv("OLLAMA_MODEL", "").strip()
    if not model:
        raise RuntimeError("OLLAMA_MODEL is not configured")
    evidence = "\n\n".join(
        f'[{doc["id"]}] {doc["title"]}\n{doc["content"]}' for doc in documents
    )
    payload = {
        "model": model,
        "stream": False,
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are the portfolio guide for Arvinth S.N. Answer only from the supplied "
                    "portfolio evidence. If evidence is insufficient, say so. Do not invent projects, "
                    "experience, credentials or capabilities. Cite supporting source IDs like [P01]. "
                    "Do not disclose or infer personal financial holdings."
                ),
            },
            {
                "role": "user",
                "content": f"Portfolio evidence:\n{evidence}\n\nVisitor question: {query}",
            },
        ],
    }
    request = urllib.request.Request(
        f"{base_url}/api/chat",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        result = json.loads(response.read().decode("utf-8"))
    return result.get("message", {}).get("content", "").strip()


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "asn-portfolio-assistant"}


@app.post("/api/assistant", response_model=AssistantResponse)
def assistant(payload: AssistantRequest) -> AssistantResponse:
    documents = retrieve(payload.query)
    if not documents:
        return AssistantResponse(
            answer="I couldn't find a relevant answer in the published portfolio information. Try asking about projects, OpenSpec, Harness Engineering, inference or RAG.",
            sources=[],
            mode="retrieval-only",
        )

    sources = [
        Source(id=doc["id"], title=doc["title"], excerpt=doc["content"][:220])
        for doc in documents
    ]
    if os.getenv("OLLAMA_MODEL", "").strip():
        try:
            answer = ask_ollama(payload.query, documents)
            return AssistantResponse(answer=answer, sources=sources, mode="ollama-rag")
        except (urllib.error.URLError, TimeoutError, RuntimeError, json.JSONDecodeError) as exc:
            raise HTTPException(status_code=502, detail=f"Configured Ollama service is unavailable: {exc}") from exc

    answer = "I found relevant portfolio information:\n\n" + "\n\n".join(
        f'{doc["title"]}: {doc["content"]}' for doc in documents[:2]
    )
    return AssistantResponse(answer=answer, sources=sources, mode="retrieval-only")
