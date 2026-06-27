from pydantic import BaseModel, Field

from app.domain.entities.knowledge import ThoughtReference
from app.domain.entities.problem import ProblemUnderstanding


class AnalyzeRequest(BaseModel):
    message: str = Field(min_length=2)
    knowledge_base_ids: list[str] = Field(default_factory=lambda: ["kb_maoxuan"])
    stream: bool = False


class AnalyzeResponse(BaseModel):
    session_id: str
    problem_understanding: ProblemUnderstanding
    answer_markdown: str
    references: list[ThoughtReference]
