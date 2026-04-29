import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mb-5 flex flex-col gap-2 border-b border-white/5 pb-5 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div>
        {eyebrow && (
          <div className="font-display text-[10px] tracking-[0.4em] text-cyan-300/80">
            {eyebrow}
          </div>
        )}
        <h1 className="mt-1 font-display text-2xl tracking-wide text-slate-100 sm:text-3xl">
          <span className="holo-text">{title}</span>
        </h1>
        {subtitle && (
          <p className="mt-1 max-w-2xl text-sm text-slate-400">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="h-px w-6 bg-gradient-to-r from-cyan-400/60 to-transparent" />
      <span className="font-display text-[10px] tracking-[0.3em] text-slate-300">
        {String(children).toUpperCase()}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}
