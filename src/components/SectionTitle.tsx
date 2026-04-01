import { type FC } from "react";

interface SectionTitleProps {
  title: string;
  description?: string; // опционально
  classNames?: string;
}

const SectionTitle: FC<SectionTitleProps> = ({
  title,
  description,
  classNames = "",
}) => {
  return (
    <div className={classNames}>
      <div className="flex flex-col gap-1.5 mb-1 mx-3">
        {/* Заголовок */}
        <h1 className="text-[24px] text-white font-montserrat">{title}</h1>

        {/* Описание */}
        {description && (
          <p className="text-[16px] text-white  font-montserrat">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionTitle;
