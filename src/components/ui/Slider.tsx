import { useState } from 'react';

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  onChange?: (value: number) => void;
  className?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

export default function Slider({ 
  min = 0, 
  max = 100, 
  step = 1, 
  value = 50, 
  onChange,
  className = '',
  color = 'primary'
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(value);
  
  const colors = {
    primary: 'accent-blue-500',
    success: 'accent-green-500',
    warning: 'accent-yellow-500',
    danger: 'accent-red-500'
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    setInternalValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className={`w-full ${className}`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={internalValue}
        onChange={handleChange}
        className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${colors[color]}`}
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>{min}</span>
        <span className="font-medium">{internalValue}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}