import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface FieldWrapperProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

const CONTROL_BASE =
  'w-full rounded-sm border bg-white px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-emerald-brand focus:border-emerald-brand';

function FieldLabel({ id, label, required }: Pick<FieldWrapperProps, 'id' | 'label' | 'required'>) {
  return (
    <label htmlFor={id} className="block text-[13px] font-semibold text-forest mb-1.5">
      {label}
      {required ? <span className="text-emerald-brand ml-1" aria-hidden="true">*</span> : null}
    </label>
  );
}

function FieldMeta({ id, hint, error }: Pick<FieldWrapperProps, 'id' | 'hint' | 'error'>) {
  if (error) {
    return (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12px] font-medium text-[#B42318]">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={`${id}-hint`} className="mt-1.5 text-[12px] text-ink-muted">
        {hint}
      </p>
    );
  }
  return null;
}

export function TextInput({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  ...props
}: FieldWrapperProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${CONTROL_BASE} ${error ? 'border-[#B42318]' : 'border-border-cool'} ${className}`}
        {...props}
      />
      <FieldMeta id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  ...props
}: FieldWrapperProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${CONTROL_BASE} min-h-[120px] resize-y ${error ? 'border-[#B42318]' : 'border-border-cool'} ${className}`}
        {...props}
      />
      <FieldMeta id={id} hint={hint} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  children,
  ...props
}: FieldWrapperProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <FieldLabel id={id} label={label} required={required} />
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${CONTROL_BASE} ${error ? 'border-[#B42318]' : 'border-border-cool'} ${className}`}
        {...props}
      >
        {children}
      </select>
      <FieldMeta id={id} hint={hint} error={error} />
    </div>
  );
}
