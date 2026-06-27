import { Loader2, CheckCircle2, AlertCircle, Inbox } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  className = '',
  as: Comp = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const base =
    'eyebrow inline-flex items-center justify-center gap-2 px-7 py-3.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]';
  const variants = {
    primary: 'bg-ink text-paper hover:bg-clay-dark',
    outline: 'border border-ink text-ink hover:bg-ink hover:text-paper',
    ghost: 'text-ink hover:text-clay',
    danger: 'border border-error text-error hover:bg-error hover:text-paper',
  };
  return (
    <Comp className={`${base} ${variants[variant]} ${className}`} {...props}>
      {Icon && iconPosition === 'left' && <Icon size={15} strokeWidth={1.75} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={15} strokeWidth={1.75} />}
    </Comp>
  );
}

export function Input({ label, error, className = '', icon: Icon, ...props }) {
  return (
    <label className="flex flex-col gap-2">
      {label && <span className="eyebrow text-ink">{label}</span>}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={16}
            strokeWidth={1.6}
            className="absolute right-3.5 text-mist pointer-events-none"
          />
        )}
        <input
          className={`w-full bg-transparent border border-stone-dark focus:border-ink px-4 py-3 text-sm transition-colors duration-300 outline-none ${
            Icon ? 'pr-11' : ''
          } ${className}`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs text-error flex items-center gap-1.5">
          <AlertCircle size={12} strokeWidth={2} />
          {error}
        </span>
      )}
    </label>
  );
}

export function Select({ label, error, className = '', children, ...props }) {
  return (
    <label className="flex flex-col gap-2">
      {label && <span className="eyebrow text-ink">{label}</span>}
      <select
        className={`bg-paper border border-stone-dark focus:border-ink px-4 py-3 text-sm transition-colors duration-300 outline-none cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span className="text-xs text-error flex items-center gap-1.5">
          <AlertCircle size={12} strokeWidth={2} />
          {error}
        </span>
      )}
    </label>
  );
}

export function Spinner({ className = '' }) {
  return (
    <div className={`flex items-center justify-center py-20 ${className}`}>
      <Loader2 size={28} strokeWidth={1.5} className="text-ink animate-spin" />
    </div>
  );
}

export function EmptyState({ title, description, action, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 px-6 animate-fade-in-up">
      <div className="w-14 h-14 rounded-full bg-stone flex items-center justify-center mb-6">
        <Icon size={24} strokeWidth={1.5} className="text-mist" />
      </div>
      <p className="font-display text-3xl italic mb-3">{title}</p>
      {description && <p className="text-mist text-sm max-w-md mb-6">{description}</p>}
      {action}
    </div>
  );
}

export function Alert({ children, variant = 'error' }) {
  const isError = variant === 'error';
  const styles = isError
    ? 'border-error/30 bg-error/5 text-error'
    : 'border-clay/30 bg-clay/5 text-clay-dark';
  const Icon = isError ? AlertCircle : CheckCircle2;
  return (
    <div className={`border text-sm px-4 py-3 flex items-start gap-2.5 ${styles}`}>
      <Icon size={16} strokeWidth={1.75} className="mt-0.5 flex-shrink-0" />
      <span>{children}</span>
    </div>
  );
}
