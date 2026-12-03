interface CreateButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

export default function CreateButton({
  onClick,
  label = "Create",
  disabled = false,
}: CreateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
     className="flex cursor-pointer items-center justify-center rounded-xl
  border border-[#3B7651]/40
  bg-[#17452D] px-4 py-2.5
  text-sm font-medium text-white
  transition-colors
  hover:bg-[#205A3B]"
    >
      <img
        src="/images/icons/create.png"
        alt=""
        className="h-7 w-7 object-contain"
      />
    </button>
  );
}