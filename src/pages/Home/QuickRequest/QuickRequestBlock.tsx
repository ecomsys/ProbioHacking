import { type FC } from "react";
import QuickRequestItem from "./QuickRequestItem";

// Типизация карточки
export interface QuickRequestResponse {
  id: string;
  iconId: string;
  title: string;
  description: string;
}

// Пропсы блока
interface QuickRequestsBlockProps {
  header: string;
  requests: QuickRequestResponse[];
  onItemClick?: (id: string) => void; // callback по клику на карточку
}

const QuickRequestsBlock: FC<QuickRequestsBlockProps> = ({
  header,
  requests,
  onItemClick,
}) => {
  return (
    <div className="bg-brand-secondary rounded-4xl pt-2 pb-3 px-3 flex flex-col">
      {/* Заголовок блока */}
      <div className="font-montserrat text-brand-vtor text-lg  leading-[1.78] mb-2">{header}</div>

      {/* Список карточек */}
      <div className="flex flex-col gap-3 text-brand-secondary">
        {requests.map((req) => (
          <QuickRequestItem
            key={req.id}
            iconId={req.iconId}
            title={req.title}
            description={req.description}
            onClick={() => onItemClick?.(req.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default QuickRequestsBlock;
