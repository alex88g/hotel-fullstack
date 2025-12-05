interface InputProps {
  value: any;
  onChange: (val: any) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}

export const Input = ({
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-4 py-3 rounded-xl border border-gray-300 
      focus:border-rose-400 focus:ring-2 focus:ring-rose-300 
      transition outline-none text-lg ${className}`}
    />
  );
};
