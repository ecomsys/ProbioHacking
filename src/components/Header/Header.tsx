import WebApp from "@twa-dev/sdk";

interface HeaderProps {
  onBurgerClick: () => void; // функция открытия HistoryDrawer
}

export function Header({ onBurgerClick }: HeaderProps) {

  const user = WebApp.initDataUnsafe?.user;
  const avatarUrl = user?.photo_url || "/images/avatar.png";

  return (
    <header className="sticky top-0">
      <div className="header-container pt-7.5 h-21 px-4">
        <div className="flex justify-between items-center">
          {/* Кнопка бургер */}
          <button
            className="burger focus:outline-none"
            onClick={onBurgerClick} // вызываем callback из Layout
          >
            <svg className="w-5 h-3">
              <use xlinkHref="/sprite/sprite.svg#burger" />
            </svg>
          </button>

          {/* Аватар пользователя справа */}         
          <img
            src={avatarUrl}
            alt="avatar"
            className="w-[35px] h-[35px] rounded-full"
          />
        </div>
      </div>
    </header>
  );
}
