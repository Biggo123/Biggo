import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card ${className}`}>{children}</div>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  block?: boolean;
  busy?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({
  children,
  block,
  busy,
  variant = 'primary',
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`btn btn--${variant}${block ? ' btn--block' : ''}`}
      disabled={disabled || busy}
      {...rest}
    >
      {busy ? '…' : children}
    </button>
  );
}

export function Spinner() {
  return <span className="spinner" aria-label="Loading" />;
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

export function Field({ label, ...rest }: FieldProps) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input className="field__input" {...rest} />
    </label>
  );
}
