interface StatCardProps {
  stat: string;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatCard({ stat, label, size = 'md' }: StatCardProps) {
  const statSize = {
    sm: 'text-4xl',
    md: 'text-5xl',
    lg: 'text-7xl',
  }[size];

  return (
    <div className="flex flex-col gap-1">
      <span className={`${statSize} font-black text-white tabular-nums leading-none`}>
        {stat}
      </span>
      <span className="text-slate-400 text-sm leading-snug max-w-xs">{label}</span>
    </div>
  );
}
