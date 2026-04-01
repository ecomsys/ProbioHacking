import { type FC } from "react";

interface ListItem {
  text: string;
}

interface TargetListProps {
  title: string;
  iconId: string;
  items: ListItem[];
  markerColors: string[]; // массив цветов для маркеров, по порядку
}

const TargetList: FC<TargetListProps> = ({ title, iconId, items, markerColors }) => {
  return (
    <div className="bg-brand-vtor rounded-[12px] px-3 py-3 flex flex-col gap-2.5 mx-3">
      {/* Верхний ряд: иконка + заголовок */}
      <div className="flex items-center gap-2">
        <div className="w-4.5 h-4.5 flex-shrink-0 text-brand-secondary">
          <svg className="w-4.5 h-4.5">
            <use xlinkHref={`/sprite/sprite.svg#${iconId}`} />
          </svg>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="text-lg font-medium text-brand-secondary leading-[1.33]">
            {title}
          </div>
        </div>
      </div>

      {/* Нижний ряд: список */}
      <ol className="flex flex-col gap-1 list-none pl-0">
        {items.map((item, index) => (
          <li key={index} className="flex flex-start gap-1.5">
            {/* Цветная точка */}
            <span
              className="w-[5px] h-[5px] rounded-full mt-1 flex-shrink-0"
              style={{ backgroundColor: markerColors[index % markerColors.length] }}
            />
            <span className="text-[10px] text-brand-secondary font-medium">{item.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TargetList;
