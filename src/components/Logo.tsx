export function LogoMark({ className }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full scale-110"
      >
        <circle cx="50" cy="50" r="40" fill="#1A1A1A" />
        <defs>
          <filter id="starGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <radialGradient id="circleGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2A2A2A" />
            <stop offset="100%" stopColor="#0A0A0A" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="url(#circleGrad)" />
        <path
          d="M50 20 Q50 50 80 50 Q50 50 50 80 Q50 50 20 50 Q50 50 50 20 Z"
          fill="white"
          filter="url(#starGlow)"
        />
      </svg>
    </div>
  );
}
