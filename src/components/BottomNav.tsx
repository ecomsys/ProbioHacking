import { NavLink } from "react-router-dom";

interface NavItem {
  to: string;
  iconId: string;
  label: string;
  iconWidth?: string;
  iconHeight?: string;
}

const navItems: NavItem[] = [
  {
    to: "/home",
    iconId: "home",
    label: "Главная",
    iconWidth: "w-6",
    iconHeight: "h-7",
  },
  {
    to: "/diagnostic",
    iconId: "diagnostic",
    label: "Диагностика",
    iconWidth: "w-5",
    iconHeight: "h-6.5",
  },
  {
    to: "/health",
    iconId: "health",
    label: "Здоровье",
    iconWidth: "w-6.5",
    iconHeight: "h-6.5",
  },
  {
    to: "/diary",
    iconId: "dairy",
    label: "Дневник",
    iconWidth: "w-7",
    iconHeight: "h-6",
  },
  {
    to: "/knowledge",
    iconId: "knowledge",
    label: "База знаний",
    iconWidth: "w-7",
    iconHeight: "h-6",
  },
];

export function BottomNav() {
  return (
    <div className="absolute z-10 left-0 right-0 bottom-2.5 bottom-nav-container">
      <nav className="relative rounded-[20px] overflow-hidden">
        {/* Overlay для псевдо-блюра */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0,0,0,0.4)", // полупрозрачный фон
            filter: "blur(40px)", // блюр для всех
            WebkitBackdropFilter: "blur(40px)", // на Safari
            backdropFilter: "blur(40px)", // для браузеров, где работает
          }}
        />
        <div className="relative flex w-full justify-between items-center py-3.5 ps-4 pe-2">
          {navItems.map(({ to, iconId, label, iconWidth, iconHeight }) => (
            <NavLink
              key={to}
              to={to}             
              className={({ isActive }) =>
                `flex flex-col h-[46px] justify-between items-center ${
                  isActive ? "text-grayscale-500" : "text-white"
                }`
              }
            >
              <svg className={`${iconWidth} ${iconHeight}`}>
                <use xlinkHref={`/sprite/sprite.svg#${iconId}`} />
              </svg>
              <span className="text-[11px] leading-[1.27] font-normal">
                {label}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
