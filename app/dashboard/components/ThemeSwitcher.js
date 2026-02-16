import { useApp } from "../context/AppContext";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useApp();

  return (
    <div>
      <p>Trenutna tema: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Promeni temu
      </button>
    </div>
  );
}
