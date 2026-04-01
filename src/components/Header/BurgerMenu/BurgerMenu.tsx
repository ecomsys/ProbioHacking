import { type FC } from "react";
import WebApp from "@twa-dev/sdk";

import { BurgerMenuDrawerMocks } from "./BurgerMenuMocks";

interface BurgerMenuDrawerProps {
  ref?: React.Ref<HTMLDivElement>;
  isOpen: boolean;
  onClose: () => void;
  onItemClick?: (id: string) => void; // функция вызывается при клике на запрос
}

const BurgerMenuDrawer: FC<BurgerMenuDrawerProps> = ({
  isOpen,
  onClose,
  onItemClick,
  ref,
}) => {
  const user = WebApp.initDataUnsafe?.user;
  const avatarUrl = user?.photo_url || "/images/avatar.png";
  const fullName = `${user?.first_name || ""} ${user?.last_name || ""}`;

  return (
    <>
      {/* Затемнение под канвасом */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Канвас истории */}
      <div
        ref={ref}
        className={`absolute top-0 left-0 h-full z-50 w-73  bg-brand-vtor shadow-xl transform transition-transform 
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Заголовок и крестик */}

        
        <div className="flex justify-between items-start ps-3 pe-5 pt-7 pb-9">
          <h2 className="text-lg font-bold text-black leading-[1.78] font-montserrat">
            Прошлые запросы
          </h2>
          <button
            onClick={onClose}
            className="text-xl font-bold text-black focus:outline-none"
          >
            <svg className="w-7.5 h-7.5">
              <use xlinkHref="/sprite/sprite.svg#close" />
            </svg>
          </button>
        </div>

        {/* Контент с вертикальным скроллом */}
        <div
          className="scroll-open scrollbar-none scroll-touch overflow-y-auto  px-3 "
          style={{ height: "calc(100vh - 96px - 63px)" }}
        >
          <div className="h-full">
          {BurgerMenuDrawerMocks.map((group) => (
            <div key={group.group} className="mb-5">
              <div className="text-grayscale-700 font-semibold text-sm mb-2">
                {group.group}
              </div>
              <div className="space-y-2">
                {group.requests.map((req) => (
                  <div
                    key={req.id}
                    className="text-sm text-black"
                    onClick={() => onItemClick?.(req.id)} // вот обработчик клика
                  >
                    {req.text}
                  </div>
                ))}
              </div>
            </div>
          ))}
          </div>

          {/*  ФЕЙК СКРОЛЛ-БУФЕР */}
          <div style={{ height: "1px" }} />
        </div>

        {/* Футер с аватаркой и именем */}
        <div className="flex items-end justify-between ps-3 pe-5 pb-5 pt-2 mt-auto">
          <img
            src={avatarUrl}
            alt="avatar"
            className="w-[35px] h-[35px] rounded-full mr-3"
          />
          <div className="text-black text-[16px] font-medium">
            {fullName || "Иван Иванов"}
          </div>
        </div>
      </div>
    </>
  );
};

export default BurgerMenuDrawer;
