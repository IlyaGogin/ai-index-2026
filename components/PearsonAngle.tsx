interface PearsonAngleProps {
  text: string;
  compact?: boolean;
}

export default function PearsonAngle({ text, compact = false }: PearsonAngleProps) {
  return (
    <div
      className={`
        border-l-4 border-teal-600 bg-teal-950/40 rounded-r-lg
        ${compact ? 'px-4 py-3' : 'px-5 py-4'}
      `}
    >
      <p className="text-teal-300 text-xs font-semibold uppercase tracking-widest mb-1">
        Pearson Angle
      </p>
      <p className={`text-teal-100 leading-relaxed ${compact ? 'text-sm' : 'text-sm'}`}>
        {text}
      </p>
    </div>
  );
}
