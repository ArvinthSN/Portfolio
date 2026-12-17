# Portfolio Assistant API

A small FastAPI service that retrieves published portfolio facts and can optionally generate a grounded answer through a local Ollama model.

## Run

\`\`\`powershell
cd backend
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
\`\`\`

The API health check is available at \`http://localhost:8000/api/health\`.

## Assistant endpoint

\`POST /api/assistant\`

\`\`\`json
{ "query": "What is Harness Engineering?" }
\`\`\`

Without an Ollama model configured, the API returns retrieved portfolio excerpts and identifies its mode as \`retrieval-only\`. To enable generated answers, configure \`OLLAMA_BASE_URL\` and \`OLLAMA_MODEL\` in the environment, then run a compatible local Ollama service.

The generation prompt is constrained to the retrieved portfolio evidence and asks the model to cite source IDs. This is a starter lexical retrieval implementation, not a vector database or production RAG stack. Add embeddings, a persistent vector index, authentication, rate limiting, request logging controls and evaluation before public deployment.
