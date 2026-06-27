import { AppShell } from "@/components/layout/AppShell";
import { ThinkingAssistant } from "@/features/chat/ThinkingAssistant";

export default function Home() {
  return (
    <AppShell>
      <ThinkingAssistant />
    </AppShell>
  );
}
