interface PearsonAngleProps {
  text: string;
  compact?: boolean;
}

export default function PearsonAngle({ text, compact = false }: PearsonAngleProps) {
  return (
    <div
      className={`rounded-r-lg ${compact ? 'px-4 py-3' : 'px-5 py-4'}`}
      style={{
        borderLeft: '3px solid var(--teal)',
        background: 'rgba(45,212,191,0.06)',
      }}
    >
      <p
        className="text-xs font-bold uppercase tracking-widest mb-1"
        style={{ color: 'var(--teal)' }}
      >
        Pearson Angle
      </p>
      <p className="text-sm leading-relaxed" style={{ color: 'rgba(45,212,191,0.85)' }}>
        {text}
      </p>
    </div>
  );
}
