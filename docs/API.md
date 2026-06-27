# API

## POST `/api/chat/analyze`

Request:

```json
{
  "message": "老板总是否定我",
  "knowledge_base_ids": ["kb_maoxuan"],
  "stream": false
}
```

Response:

```json
{
  "session_id": "uuid",
  "problem_understanding": {
    "event": "...",
    "people": [],
    "user_goal": "...",
    "emotions": [],
    "conflicts": [],
    "main_contradiction": "...",
    "secondary_contradictions": [],
    "problem_type": "workplace_conflict"
  },
  "answer_markdown": "...",
  "references": []
}
```

## GET `/api/knowledge-bases`

Returns available knowledge bases.
