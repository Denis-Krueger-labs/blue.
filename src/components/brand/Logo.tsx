type LogoProps = {
  compact?: boolean;
  withIcon?: boolean;
};

export function Logo({ compact = false, withIcon = true }: LogoProps) {
  return (
    <span className={compact ? 'logo logo-compact' : 'logo'}>
      {withIcon && (
        <img
          src="/assets/logos/blue-platform-logo.png"
          alt=""
          className="logo-icon"
        />
      )}

      <span className="logo-word">
        blue<span className="logo-dot">.</span>
      </span>
    </span>
  );
}