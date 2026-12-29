import { useTheme } from '../../context/ThemeContext.jsx';

function Button({
  children,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  onClick,
  fullWidth = false,
}) {
  const { isDark } = useTheme();

  const variants = {
    primary: 'bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)] hover:opacity-90 shadow-lg shadow-[var(--kostera-primary)]/25',
    secondary: 'bg-[var(--kostera-primary-container)] text-[var(--kostera-text-on-primary)] hover:opacity-90',
    outline: 'border-2 border-[var(--kostera-border)] text-[var(--kostera-primary)] bg-transparent hover:bg-[var(--kostera-primary)] hover:text-[var(--kostera-text-on-primary)]',
    ghost: 'text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] bg-transparent',
    google: 'bg-[var(--kostera-surface)] border border-[var(--kostera-border)] text-[var(--kostera-text-main)] hover:bg-[var(--kostera-bg)]',
  };

  const base = 'font-medium rounded px-6 py-3 transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;