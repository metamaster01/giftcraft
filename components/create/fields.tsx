import type { ReactNode } from "react";

/** Shared look for every input in the wizard. */
export const inputClass =
  "w-full rounded-2xl border-[3px] border-ink bg-white px-4 py-3 text-xl font-bold text-ink shadow-pop-sm outline-none transition placeholder:font-semibold placeholder:text-ink/35 focus:-translate-y-0.5 focus:shadow-pop focus:border-grape";

export function Field({
  label,
  hint,
  children,
  htmlFor,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block font-display text-lg font-bold">
        {label}
        {hint ? <span className="ml-2 text-sm font-semibold text-ink-soft">{hint}</span> : null}
      </label>
      {children}
    </div>
  );
}

/** A tappable suggestion chip. */
export function Chip({
  children,
  onClick,
  active = false,
  disabled = false,
}: {
  children: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border-[3px] border-ink px-4 py-1.5 text-left text-base font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "bg-sun shadow-pop-sm" : "bg-white hover:bg-sun-soft"
      }`}
    >
      {children}
    </button>
  );
}

export function Counter({ value, max }: { value: number; max: number }) {
  return (
    <span className={`text-sm font-bold ${value > max * 0.9 ? "text-pink" : "text-ink-soft"}`}>
      {value}/{max}
    </span>
  );
}
