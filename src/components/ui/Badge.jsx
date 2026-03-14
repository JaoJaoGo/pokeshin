export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${className}`}
    >
      {children}
    </span>
  );
}