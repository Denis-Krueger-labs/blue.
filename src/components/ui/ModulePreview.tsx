import type { ModuleCount } from '../../data/project';

export function ModulePreview({ count }: { count: ModuleCount }) {
  const columns = Math.min(count, 2);
  const rows = Math.ceil(count / columns);
  const width = 60;
  const height = 24;
  const gap = 3;
  const totalWidth = columns * width + (columns - 1) * gap;
  const totalHeight = rows * height + (rows - 1) * gap;

  return (
    <svg className="blue-module-preview" viewBox="0 0 160 148" role="img"
      aria-label={`Schematische Draufsicht: ${count} ${count === 1 ? 'Modul' : 'Module'}`}>
      <rect x="1" y="1" width="158" height="146" fill="var(--surface-dark)" stroke="var(--border)" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M 8 ${14 + i * 20} h 144`} stroke="var(--aqua)" strokeOpacity=".16" />
      ))}
      {Array.from({ length: count }, (_, i) => {
        const x = (160 - totalWidth) / 2 + (i % columns) * (width + gap);
        const y = (148 - totalHeight) / 2 + Math.floor(i / columns) * (height + gap);
        return (
          <g key={i}>
            <rect x={x} y={y} width={width} height={height} rx="1" fill="var(--aqua)"
              fillOpacity=".22" stroke="var(--aqua)" strokeWidth="1.5" />
            <rect x={x + 4} y={y + 4} width={width - 8} height={height - 8} fill="none"
              stroke="var(--aqua)" strokeOpacity=".45" />
          </g>
        );
      })}
    </svg>
  );
}
