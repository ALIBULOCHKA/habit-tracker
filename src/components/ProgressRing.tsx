export function ProgressRing({ progress }: { progress: number }) {
  const size = 170;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const tone = progress >= 70 ? 'g' : progress >= 40 ? 'y' : 'r';
  return (
    <div className="ringbox" style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size} height={size} fill="none" strokeWidth={stroke}>
        <circle cx="50%" cy="50%" r={radius} stroke="var(--track)" />
        <circle cx="50%" cy="50%" r={radius} className={'rf ' + tone}
          transform="rotate(-90 85 85)" strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress / 100)} />
      </svg>
      <span className="ringnum">{progress}%</span>
    </div>
  );
}
