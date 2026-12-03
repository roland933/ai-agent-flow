
interface WorkshopActionButtonProps {
  icon: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "danger";
  size?:string
  iconSize?:string,
}

export default function WorkshopActionButton({
  icon,
  label,
  onClick,
  disabled = false,
  variant = "default",
  size = "h-9 w-9",
  iconSize="h-7 w-7"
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
        flex ${size} shrink-0 items-center justify-center
        rounded-lg border transition-all duration-200
        disabled:cursor-not-allowed disabled:opacity-30
        disabled:grayscale-100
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
        className={`${iconSize} object-contain transition-transform duration-200 group-hover:scale-110`}
      />
    </button>
  );
}
