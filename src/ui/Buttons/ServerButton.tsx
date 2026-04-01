import ActionButton from "@/UI/Buttons/ActionButton";

interface ServerButtonProps {
  action: "newChat" | "diagnostic";
}

export function ServerButton({ action }: ServerButtonProps) {
  const handleClick = () => {
    switch (action) {
      case "newChat":
        console.log("Создать новый чат"); // тут твоя функция
        break;
      case "diagnostic":
        console.log("Пройти диагностику"); // тут твоя функция
        break;
    }
  };

  return (
    <ActionButton
      title={action === "newChat" ? "Создать новый чат" : "Пройти диагностику"}
      iconId={action === "newChat" ? "plus" : ""}
      onClick={handleClick}
      className="mt-3 text-sm text-brand-vtor tracking-[-0.02em]"
    />    
  );
}
