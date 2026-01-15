type IconButtonProps = {
  icon: string;
  label: string;
  className?: string;
};

export default function IconButton({ icon, label, className }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex items-center justify-center transition-colors ${className ?? ""}`}
    >
      <span className="material-symbols-outlined">{icon}</span>
    </button>
  );
}
