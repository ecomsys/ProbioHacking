import KnowledgeAccordions from "@/pages/Knowledge/Accordions/KnowledgeAccordions";
import { knowledgeAccordionsItems } from "@/pages/Knowledge/Accordions/KnowledgeAccordionsMocks";
import SetionHeader from "@/components/SectionTitle";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible"; // наш hook

export function Knowledge() {
  const keyboardVisible = useKeyboardVisible();
  return (
    <div
      className={`scroll-open scroll-touch scrollbar-none overflow-y-auto flex flex-col gap-3  ${
        !keyboardVisible ? "pb-26" : ""
      }`}
      style={{ height: "calc(100vh - 84px)" }}
    >
      {/* Заголовок страницы */}

      <SetionHeader
        title="База знаний"
        description="Просмотрите свои рекомендации"
      />

      {/* Блок рекомендаций */}
      <KnowledgeAccordions items={knowledgeAccordionsItems} />
    </div>
  );
}
