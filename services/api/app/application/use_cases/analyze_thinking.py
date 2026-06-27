from uuid import uuid4

from app.application.services.answer_composer import AnswerComposer
from app.application.services.problem_understanding import ProblemUnderstandingService
from app.application.services.rag_retriever import RagRetriever
from app.domain.entities.session import ThinkingSession


class AnalyzeThinkingUseCase:
    def __init__(
        self,
        understanding_service: ProblemUnderstandingService | None = None,
        retriever: RagRetriever | None = None,
        composer: AnswerComposer | None = None,
    ) -> None:
        self.understanding_service = understanding_service or ProblemUnderstandingService()
        self.retriever = retriever or RagRetriever()
        self.composer = composer or AnswerComposer()

    def execute(self, message: str, knowledge_base_ids: list[str]) -> ThinkingSession:
        problem = self.understanding_service.analyze(message)
        references = self.retriever.search(problem, knowledge_base_ids)
        answer = self.composer.compose(message, problem, references)

        return ThinkingSession(
            id=str(uuid4()),
            original_input=message,
            problem_understanding=problem,
            answer_markdown=answer,
            references=references,
        )
