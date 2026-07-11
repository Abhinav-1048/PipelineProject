import { useState, useRef, useEffect } from "react";
import { Palette } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";

export const ThemeSwitcher = () => {
  const { themeId, setThemeId, palettes } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="fixed top-2 right-7 z-50">
      {open && (
        <div className="mb-2 w-44 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-lg">
          {palettes.map((palette) => (
            <button
              key={palette.id}
              type="button"
              onClick={() => {
                setThemeId(palette.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-[var(--color-surfaceMuted)] ${
                themeId === palette.id
                  ? "text-[var(--color-text)] font-medium"
                  : "text-[var(--color-textMuted)]"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-[var(--color-border)]"
                style={{ backgroundColor: palette.colors.accent }}
              />
              {palette.name}
              {themeId === palette.id && (
                <span className="ml-auto text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change theme"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-md transition-transform hover:scale-105"
      >
        <Palette size={18} />
      </button>
    </div>
  );
};
