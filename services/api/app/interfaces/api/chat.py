from fastapi import APIRouter, HTTPException

from app.application.use_cases.analyze_thinking import AnalyzeThinkingUseCase
from app.interfaces.schemas.chat import AnalyzeRequest, AnalyzeResponse

router = APIRouter()
use_case = AnalyzeThinkingUseCase()


@router.post("/analyze", response_model=AnalyzeResponse)
def analyze_problem(payload: AnalyzeRequest) -> AnalyzeResponse:
    message = payload.message.strip()
    if len(message) < 2:
        raise HTTPException(status_code=400, detail="Message is too short.")

    session = use_case.execute(
        message=message,
        knowledge_base_ids=payload.knowledge_base_ids,
    )

    return AnalyzeResponse(
        session_id=session.id,
        problem_understanding=session.problem_understanding,
        answer_markdown=session.answer_markdown,
        references=session.references,
    )
