import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

function ThemeSwitcher({ className }) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
      className={`relative inline-flex items-center justify-between w-11 h-6 rounded-full bg-[var(--kostera-gray-200)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kostera-primary)]/50 focus-visible:ring-offset-2 active:scale-95 ${className || ''}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-[var(--kostera-white)] shadow-sm transition-all duration-300 ease-out ${isDark ? 'translate-x-5' : 'translate-x-0'}`}
      />
      <Sun
        className="absolute left-1 top-1/2 -translate-y-1/2 h-4 w-4 text-yellow-400 transition-opacity duration-300"
        style={{ opacity: isDark ? 1 : 0.4 }}
      />
      <Moon
        className="absolute right-1 top-1/2 -translate-y-1/2 h-4 w-4 text-indigo-400 transition-opacity duration-300"
        style={{ opacity: isDark ? 0.4 : 1 }}
      />
    </button>
  );
}

export default ThemeSwitcher;