type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  variant?: ButtonVariant;
}

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-rose-500 hover:bg-rose-600 text-white shadow-md hover:shadow-lg active:scale-95 transition-all rounded-xl",
  secondary:
    "bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl transition active:scale-95",
  danger:
    "bg-red-500 hover:bg-red-600 text-white rounded-xl transition active:scale-95",
  ghost:
    "bg-white hover:bg-gray-100 border border-gray-300 text-gray-700 rounded-xl transition active:scale-95",
};

export const Button = ({
  text,
  onClick,
  className = "",
  variant = "primary",
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 text-lg font-semibold ${styles[variant]} ${className}`}
    >
      {text}
    </button>
  );
};
