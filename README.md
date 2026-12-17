# ASN® — Engineering Portfolio

A minimal editorial portfolio for Arvinth S.N., with a dedicated interactive AI engineering laboratory.

## Stack
- React 19 + TypeScript + Vite
- Three.js for the interactive AK Face hero
- Motion for interface transitions
- Lucide React icons
- Responsive CSS design system

## Run locally
\`\`\`bash
npm install
npm run dev
\`\`\`

Create a production build:
\`\`\`bash
npm run build
npm run preview
\`\`\`

## AI Engineering laboratory
Open \`/ai\` to explore:
- **SDD / OpenSpec Studio:** guided change workflow from exploration through verification. This does not execute the OpenSpec CLI.
- **Harness Engineering:** deterministic agent-loop simulator with a visible execution trace. It does not call an LLM or external tools.
- **Inference Explorer:** adjustable, simplified KV-cache workload estimate. It is not a model-specific benchmark.
- **RAG Explorer:** selectable retrieval pipeline from ingestion to grounded generation.
- **Portfolio Knowledge Assistant:** local curated Q&A preview. It makes no external API calls and is not a live LLM/RAG service.

## Architecture boundaries
The current project is a static frontend. It does not include a production AI backend, vector database, authentication, model-serving runtime or live GitHub API integration. Those require separate service configuration and credentials. Interactive labs are intentionally labeled as local educational simulations.

## Notes
- Financial visuals are illustrative demo data. Personal holdings, broker information, account values and personal P&L are not displayed.
- Verify project descriptions, public repository links, LinkedIn URL and contact details before publishing.
- The application respects reduced-motion preferences.
- The \`/ai\` route requires SPA fallback support from the hosting provider. For GitHub Pages, configure a fallback or use hash-based routing.
