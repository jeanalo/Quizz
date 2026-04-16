import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const Home = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h1>Home</h1>
      <p>Tema actual: {theme}</p>
      <button onClick={}>Cambiar tema</button>
    </div>
  );
};
