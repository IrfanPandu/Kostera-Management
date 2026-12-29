import { useTheme } from '../../context/ThemeContext.jsx';

function Input({
  id,
  label,
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  error = false,
  errorText = '',
  className = '',
  required = false,
}) {
  const { isDark } = useTheme();

  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--kostera-text-secondary)] block"
        >
          {label}{required ? ' *' : ''}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full px-4 py-3 rounded border transition-colors duration-200 focus:outline-none focus:border-[var(--kostera-primary)] focus:ring-1 focus:ring-[var(--kostera-primary)] bg-[var(--kostera-surface)] text-[var(--kostera-text-main)] border-[var(--kostera-border)] ${error ? 'border-[var(--kostera-error)] focus:border-[var(--kostera-error)] focus:ring-[var(--kostera-error)]' : ''} ${className}`}
      />
      {error && errorText && (
        <p className="text-xs text-[var(--kostera-error)] mt-1">{errorText}</p>
      )}
    </div>
  );
}

export default Input;