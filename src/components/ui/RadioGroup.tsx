interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
}

export default function RadioGroup({
  options,
  value,
  onChange,
  name,
  color = 'primary',
  className = ''
}: RadioGroupProps) {
  const colors = {
    primary: 'text-blue-600 focus:ring-blue-500',
    success: 'text-green-600 focus:ring-green-500',
    warning: 'text-yellow-600 focus:ring-yellow-500',
    danger: 'text-red-600 focus:ring-red-500'
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <input
            type="radio"
            id={`${name}-${option.value}`}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={option.disabled}
            className={`h-4 w-4 ${colors[color]} bg-gray-100 border-gray-300 focus:ring-2 focus:ring-offset-2 disabled:opacity-50`}
          />
          <label
            htmlFor={`${name}-${option.value}`}
            className={`ml-2 text-sm text-gray-700 ${option.disabled ? 'opacity-50' : 'cursor-pointer'}`}
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
}