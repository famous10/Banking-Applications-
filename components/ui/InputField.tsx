"use client";

interface InputFieldProps {
  label: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export default function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
  icon,
  rightElement,
}: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className={[
            "w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400",
            "outline-none transition-all",
            "focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
            icon ? "pl-9" : "",
            rightElement ? "pr-10" : "",
            error
              ? "border-red-400 focus:ring-red-400 focus:border-red-400"
              : "border-slate-200 hover:border-slate-300",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-invalid={!!error}
          aria-describedby={error ? `${label}-error` : undefined}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p id={`${label}-error`} className="text-xs text-red-500 flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
