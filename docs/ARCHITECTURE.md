# Architecture

The backend follows Clean Architecture:

- `domain`: entities and business vocabulary
- `application`: use cases and orchestration services
- `infrastructure`: LLM, vector store, repositories, parsers, exporters
- `interfaces`: FastAPI routes and schemas

The frontend is a Next.js app organized by feature:

- `features/chat`
- `features/knowledge-base`
- `components/layout`
- `lib`

Milestone 1 uses local heuristic implementations. Later milestones can replace them with OpenAI, Chroma, SQLite repositories, and document ingestion without changing API contracts.
