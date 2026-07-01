type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={compact ? 'logo logo-compact' : 'logo'}>
      blue<span>.</span>
    </span>
  );
}