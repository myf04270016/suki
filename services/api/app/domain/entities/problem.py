from pydantic import BaseModel, Field


class ProblemUnderstanding(BaseModel):
    event: str
    people: list[str] = Field(default_factory=list)
    user_goal: str
    emotions: list[str] = Field(default_factory=list)
    conflicts: list[str] = Field(default_factory=list)
    main_contradiction: str
    secondary_contradictions: list[str] = Field(default_factory=list)
    problem_type: str
