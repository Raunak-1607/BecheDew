import type { ReactNode } from "react";

export const Panel = ({
  title,
  error,
  toolbar,
  children,
}: {
  title: string;
  error?: string;
  toolbar?: ReactNode;
  children: ReactNode;
}) => {
  return (
    <section className="min-w-0 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[16px] font-bold text-[#0F172A]">{title}</h2>
        {toolbar && <div className="flex flex-wrap gap-2">{toolbar}</div>}
      </div>
      {error && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-[#FEE2E2] px-4 py-3 text-[13.5px] font-medium text-[#B91C1C]"
        >
          {error}
        </p>
      )}
      {children}
    </section>
  );
};

const controlClass =
  "h-9 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] focus:border-[#0D7A6F] focus:outline-none";

export const SearchInput = ({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) => {
  return (
    <input
      type="search"
      aria-label={placeholder}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-56 ${controlClass}`}
    />
  );
};

export const FilterSelect = ({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: [string, string][];
}) => {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`cursor-pointer ${controlClass}`}
    >
      {options.map(([optionValue, text]) => (
        <option key={optionValue} value={optionValue}>
          {text}
        </option>
      ))}
    </select>
  );
};

export const ActionButton = ({
  children,
  onClick,
  danger,
}: {
  children: ReactNode;
  onClick: () => void;
  danger?: boolean;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer text-[13px] font-semibold hover:underline ${
        danger ? "text-[#B91C1C]" : "text-[#0D7A6F]"
      }`}
    >
      {children}
    </button>
  );
};

export const queryPath = (path: string, params: Record<string, string>) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value)
  ).toString();
  return query ? `${path}?${query}` : path;
};
