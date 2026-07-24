interface LogoProps {
  size?: number;
  showText?: boolean;
}

export function Logo({ size = 36, showText = true }: LogoProps) {
  const id = 'logoGrad';
  return (
    <span className="logo-brand">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f46e5" />
            <stop offset="0.45" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#9333ea" />
          </linearGradient>
          <linearGradient id="logoShine" x1="8" y1="6" x2="28" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" stopOpacity="0.35" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${id})`} />
        <rect width="40" height="40" rx="11" fill="url(#logoShine)" />
        {/* Left node — freelancer */}
        <circle cx="13" cy="20" r="5.5" fill="white" fillOpacity="0.95" />
        <circle cx="13" cy="20" r="2.2" fill="#6366f1" />
        {/* Right node — employer */}
        <rect x="23.5" y="14.5" width="11" height="11" rx="2.5" fill="white" fillOpacity="0.95" />
        <rect x="26" y="17" width="6" height="1.5" rx="0.75" fill="#7c3aed" />
        <rect x="26" y="20" width="4" height="1.5" rx="0.75" fill="#7c3aed" fillOpacity="0.6" />
        {/* Connection bridge */}
        <path
          d="M18.5 20h3.5"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
        <path
          d="M22 20c1.2 0 2.2-1.8 3.5-1.8"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.7"
          fill="none"
        />
        {/* Deal pulse */}
        <circle cx="20.5" cy="20" r="1.8" fill="#22c55e" />
      </svg>
      {showText && (
        <span className="logo-text">
          Фриланс<span className="logo-accent">Биржа</span>
        </span>
      )}
    </span>
  );
}
