from pydantic import BaseModel, Field

from app.domain.entities.knowledge import ThoughtReference
from app.domain.entities.problem import ProblemUnderstanding


class ThinkingSession(BaseModel):
    id: str
    original_input: str
    problem_understanding: ProblemUnderstanding
    answer_markdown: str
    references: list[ThoughtReference] = Field(default_factory=list)
