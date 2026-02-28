import { Outlet } from "react-router-dom";
import NavigationBar from "./NavigationBar";
import LoginPage from "./LoginPage";
import { useState, useEffect } from "react";
import "./RootLayout.css";

export default function RootLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }
  useEffect(() => {
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.remove("light-theme", "dark-theme");
      document.body.classList.add(`${theme}-theme`);
    }
  }, [theme]);

  return (
    <main className={`app ${theme}-theme`}>
      {!isLoggedIn && (
        <LoginPage
          setIsLoggedIn={setIsLoggedIn}
          onToggleTheme={toggleTheme}
          theme={theme}
        />
      )}
      {isLoggedIn && (
        <NavigationBar onToggleTheme={toggleTheme} theme={theme} />
      )}
      {isLoggedIn && <Outlet />}
    </main>
  );
}
