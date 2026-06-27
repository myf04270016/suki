from app.application.use_cases.analyze_thinking import AnalyzeThinkingUseCase


def test_analyze_thinking_returns_structured_session() -> None:
    use_case = AnalyzeThinkingUseCase()

    session = use_case.execute("老板总是否定我", ["kb_maoxuan"])

    assert session.id
    assert session.problem_understanding.problem_type == "workplace_conflict"
    assert "主要矛盾" in session.answer_markdown
    assert session.references == []
    assert "当前没有来自已入库文档的可靠引用" in session.answer_markdown
