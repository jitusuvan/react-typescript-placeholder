interface InputProps {
  id: string
  name: string
  type: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder: string
  error?: string
}

export default function Input({ id, name, type, value, onChange, label, placeholder, error }: InputProps) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`w-full bg-transparent border ${error ? 'border-red-300' : 'border-gray-500/30'} outline-none rounded-full py-2.5 px-4 ${!label ? 'mb-1' : ''}`}
        placeholder={placeholder}
      />
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}