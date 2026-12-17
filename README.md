# ASN® — Engineering Portfolio

A minimal editorial portfolio for Arvinth S.N., with a dedicated interactive AI engineering laboratory and an optional FastAPI-backed portfolio assistant.

## Stack

- React 19 + TypeScript + Vite
- Three.js for the interactive AK Face hero
- Motion for interface transitions
- FastAPI for portfolio knowledge retrieval
- Optional local Ollama model for grounded answer generation

## Run the frontend

    npm install
    npm run dev

Production build:

    npm run build
    npm run preview

## Run the assistant API

    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn app.main:app --reload --port 8000

The API health endpoint is http://localhost:8000/api/health. Configure VITE_ASSISTANT_API_URL in the root .env file if the API is hosted somewhere other than http://localhost:8000.

## AI Engineering laboratory

Open /ai to explore:

- **SDD / OpenSpec Studio:** guided change workflow from exploration through verification. It does not execute the OpenSpec CLI.
- **Harness Engineering:** deterministic agent-loop simulator with a visible execution trace. It does not call an LLM or external tools.
- **Inference Explorer:** adjustable, simplified KV-cache workload estimate. It is not a model-specific benchmark.
- **RAG Explorer:** selectable retrieval pipeline from ingestion to grounded generation.
- **Portfolio Assistant:** FastAPI lexical retrieval over the published knowledge file. Configure OLLAMA_MODEL and run a local Ollama service to enable source-grounded generated answers.

## Architecture boundaries

The assistant's default mode is retrieval-only and returns matching portfolio excerpts. The optional Ollama mode adds local generation over retrieved evidence. This starter implementation is not a production vector-search system. Before public deployment, add embeddings and a persistent vector index, authentication, rate limiting, request logging controls, monitoring and answer evaluation.

The current project does not include user accounts, a production model-serving runtime or live GitHub API integration. Interactive engineering environments are educational simulations and are labeled accordingly.

## Notes

- Financial visuals are illustrative demo data. Personal holdings, broker information, account values and personal P&L are not displayed.
- Verify project descriptions, public repository links, LinkedIn URL and contact details before publishing.
- The application respects reduced-motion preferences.
- The /ai route requires SPA fallback support from the hosting provider. For GitHub Pages, configure a fallback or use hash-based routing.
