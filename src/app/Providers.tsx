// import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
// import { Provider as ReduxProvider } from "react-redux"
import WebApp from '@twa-dev/sdk'
import { useState, useEffect } from "react";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { AppRouter } from "./Routes";
import { SplashScreen } from "@/components/SplashScreen";


const Router =
  import.meta.env.MODE === "production" ? HashRouter : BrowserRouter;

export function AppProviders() {
  // const queryClient = new QueryClient()
  const [showApp, setShowApp] = useState(false); // состояние, показывать AppRouter или нет

   useEffect(() => {
    // Телега готова
    WebApp.ready();

    // Разворачиваем на весь экран
    WebApp.expand();

    // Блокируем swipe вниз, чтобы не закрывалось
    WebApp.disableVerticalSwipes();     
  }, []);

  console.log(WebApp);

  return (
    <div className="mx-auto overflow-hidden max-w-[440px] min-h-screen bg-[#3c805b]">
      <Router>
        {!showApp && (
          <SplashScreen
            delay={7000} // сколько держать заставку
            onFinish={() => setShowApp(true)} // после таймера или клика
          />
        )}

        {showApp && <AppRouter />}
      </Router>
    </div>
  );
}

export default AppProviders;
