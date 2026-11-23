import type { ReactNode } from "react";
import { Wordmark } from "./brand";

export function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16">
      <div className="mb-8">
        <Wordmark />
      </div>
      <div className="card-surface w-full max-w-[420px] p-8">
        <h1 className="text-2xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-7">{children}</div>
      </div>
    </main>
  );
}

export function Field({
  label,
  type,
  placeholder,
  autoComplete,
  value,
  onChange,
  required,
}: {
  label: string;
  type: string;
  placeholder: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="field-input"
      />
    </label>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return <p className="mt-3 text-sm text-destructive">{message}</p>;
}

export function FormSuccess({ message }: { message: string | null }) {
  if (!message) return null;
  return <p className="mt-3 text-sm text-primary">{message}</p>;
}