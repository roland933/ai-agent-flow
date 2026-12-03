
interface WorkshopActionButtonProps {
  icon: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "danger";
}

export default function WorkshopActionButton({
  icon,
  label,
  onClick,
  disabled = false,
  variant = "default",
}: WorkshopActionButtonProps) {
  const isDanger = variant === "danger";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`
        flex h-9 w-9 shrink-0 items-center justify-center
        rounded-lg border transition-all duration-200
        disabled:cursor-not-allowed disabled:opacity-30
        hover:cursor-pointer
        ${
          isDanger
            ? "border-rose-400/15 bg-rose-400/5 hover:border-rose-400/30 hover:bg-rose-400/15"
            : "border-primary/15 bg-primary/5 hover:border-primary/30 hover:bg-primary/15"
        }
      `}
    >
      <img
        src={icon}
        alt=""
        className="h-7 w-7 object-contain transition-transform duration-200 group-hover:scale-110"
      />
    </button>
  );
}
