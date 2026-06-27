from pydantic import BaseModel, Field


class KnowledgeBase(BaseModel):
    id: str
    name: str
    description: str
    status: str = "draft"


class ThoughtReference(BaseModel):
    source: str
    title: str
    chapter: str | None = None
    author: str | None = None
    thought_tags: list[str] = Field(default_factory=list)
    relevance: str
