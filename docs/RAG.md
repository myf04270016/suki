# RAG Plan

Milestone 2 will add the full ingestion and retrieval flow:

```text
Upload document
 -> parse file
 -> clean text
 -> split by chapter and semantic boundaries
 -> enrich metadata
 -> embed chunks
 -> persist vectors in Chroma
 -> persist document metadata in SQLite
```

The answer generator may explain ideas in its own words. Direct quotes must only come from retrieved chunks.
