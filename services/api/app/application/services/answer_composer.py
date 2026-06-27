from app.domain.entities.knowledge import ThoughtReference
from app.domain.entities.problem import ProblemUnderstanding


class AnswerComposer:
    def compose(
        self,
        original_input: str,
        problem: ProblemUnderstanding,
        references: list[ThoughtReference],
    ) -> str:
        reference_lines = self._format_references(references)
        people = "、".join(problem.people)
        emotions = "、".join(problem.emotions)
        conflicts = "\n".join(f"- {item}" for item in problem.conflicts)
        secondary = "\n".join(f"- {item}" for item in problem.secondary_contradictions)
        ideas = self._format_ideas(references)

        return f"""## 一、问题理解

一句话总结：你遇到的问题是「{original_input}」，它现在需要先从事实、关系、目标和可控行动四个层面拆开。

## 二、问题诊断

**主要矛盾**：{problem.main_contradiction}

**次要矛盾**：
{secondary}

**人物关系**：{people}

**目标**：{problem.user_goal}

**情绪**：{emotions}

**冲突**：
{conflicts}

**风险**：如果直接凭情绪行动，容易把“需要澄清的问题”变成“关系对抗的问题”；如果只忍耐不处理，问题会继续积累。

## 三、思想启发

{ideas}

这些思想在这里不是用来替你下结论，而是帮助你先确定事实，再判断主要矛盾，最后选择行动顺序。

## 四、行动建议

1. 写下三个可验证事实：发生了什么、发生了几次、对结果造成了什么影响。
2. 把自己的目标写成一句话，避免同时追求认可、胜利、逃避和改变对方。
3. 找到一个最小沟通场景，先询问标准或约束，而不是直接表达不满。
4. 区分可控制和不可控制：你能控制准备、表达、记录和复盘，不能直接控制他人的态度。
5. 设定一个观察周期，例如两周；每次行动后记录反馈，再决定升级沟通、调整策略或退出。
6. 如果出现持续失眠、强烈绝望、自伤念头或安全风险，请优先联系专业人士或当地紧急支持。

## 五、思维总结卡

**核心问题**：{original_input}

**主要矛盾**：{problem.main_contradiction}

**可以控制**：事实记录、目标澄清、沟通方式、行动节奏、复盘。

**不能控制**：他人的即时态度、组织环境的全部变化、过去已经发生的事。

**下一步**：先补齐事实，再做一次低风险沟通。

**一句提醒**：先把问题看清楚，再决定要不要用力。

## 六、参考资料

{reference_lines}
"""

    def _format_ideas(self, references: list[ThoughtReference]) -> str:
        if not references:
            return (
                "- 当前 MVP 尚未接入真实文档检索结果，因此这里不列具体经典出处。\n"
                "- 先使用通用问题分析框架：回到事实、区分主次矛盾、识别可控行动、设置复盘周期。"
            )

        return "\n".join(f"- **{item.title}**：{item.relevance}" for item in references)

    def _format_references(self, references: list[ThoughtReference]) -> str:
        if not references:
            return "当前没有来自已入库文档的可靠引用。接入文档 ingestion 后，此处只展示真实检索命中的来源。"

        return "\n".join(
            f"- 《{item.title}》"
            + (f"，{item.chapter}" if item.chapter else "")
            + f"，{item.source}"
            for item in references
        )
