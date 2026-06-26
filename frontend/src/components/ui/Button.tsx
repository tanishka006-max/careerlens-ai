interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "outline" | "ghost";
  disabled?: boolean;
  className?: string;
}

export default function Button({
  children, onClick, type = "button",
  variant = "primary", disabled, className = "",
}: ButtonProps) {
  const base = "px-6 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer text-sm";
  const variants = {
    primary: "text-white",
    outline: "border text-violet-400",
    ghost: "text-gray-400 hover:text-white",
  };
  const style =
    variant === "primary"
      ? { background: "linear-gradient(135deg, #7c3aed, #a855f7)", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }
      : variant === "outline"
      ? { borderColor: "rgba(139,92,246,0.4)", background: "rgba(139,92,246,0.05)" }
      : {};

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={`${base} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
