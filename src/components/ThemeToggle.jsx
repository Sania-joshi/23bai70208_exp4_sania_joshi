import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { state, dispatch } = useContext(AppContext);

  const handleThemeToggle = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  return (
    <button
      className="theme-toggle"
      onClick={handleThemeToggle}
      title={`Switch to ${state.theme === "light" ? "dark" : "light"} mode`}
      aria-label="Toggle theme"
    >
      <span className={`toggle-icon ${state.theme}`}>
        {state.theme === "light" ? "🌙" : "☀️"}
      </span>
    </button>
  );
};

export default ThemeToggle;
