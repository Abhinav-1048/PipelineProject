import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { palettes, defaultPaletteId } from "../styles/palettes";

const STORAGE_KEY = "pipeline-theme";
const ThemeContext = createContext(null);

const applyPalette = (palette) => {
  const root = document.documentElement;
  Object.entries(palette.colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });
  root.setAttribute("data-theme", palette.id);
};

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeIdState] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || defaultPaletteId;
  });

  useEffect(() => {
    const palette = palettes.find((p) => p.id === themeId) || palettes[0];
    applyPalette(palette);
  }, [themeId]);

  const setThemeId = useCallback((id) => {
    setThemeIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId, palettes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const themeContext = useContext(ThemeContext);
  if (!themeContext)
    throw new Error("useTheme must be used within ThemeProvider");
  return themeContext;
};
