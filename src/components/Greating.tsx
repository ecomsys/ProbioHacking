import { type FC } from "react";
import WebApp from "@twa-dev/sdk";

// Типизация пропсов компонента
interface GreetingProps {
  text?: string; // Текст приветствия (необязательный)
  name?: string; // Имя (если передадут вручную)
}

const Greeting: FC<GreetingProps> = ({
  text = "Привет", // Значение по умолчанию
  name,
}) => {
  // Берём имя пользователя из Telegram
  const tgName = WebApp?.initDataUnsafe?.user?.first_name || "";

  // Приоритет: пропс -> Telegram -> пусто
  const finalName = name || tgName;

  return (
    <div className="flex flex-col gap-2 -mb-3 mx-3">
      <h1 className="text-[22px] leading-[1.45] text-brand-vtor font-bold font-montserrat">{text}</h1>
      {finalName && (
        <p className="text-[15px] text-brand-vtor font-normal font-montserrat">{finalName}</p>
      )}
    </div>
  );
};

export default Greeting;
