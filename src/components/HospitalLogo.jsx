export default function HospitalLogo({ variant = 'light', size = 'md' }) {
  const dimensions = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`${dimensions} rounded-lg flex items-center justify-center shrink-0 ${
          variant === 'dark' ? 'bg-white shadow-sm' : 'bg-white border border-slate-200 shadow-soft'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
          {/* Blue vertical bar of medical cross */}
          <rect x="15.5" y="4" width="9" height="30" rx="2.5" fill="#0062E3" />
          {/* Blue left arm & orange right accent */}
          <rect x="6" y="13.5" width="28" height="9" rx="2.5" fill="#0062E3" />
          <path d="M22 13.5H31.5C32.88 13.5 34 14.62 34 16V20C34 21.38 32.88 22.5 31.5 22.5H22V13.5Z" fill="#F56A00" />
          {/* Small white ECG heartbeat pulse across cross */}
          <path
            d="M8.5 18H14L16.2 14.2L18.8 21.8L21 17L22.5 18H31.5"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="20"
            y="38.2"
            textAnchor="middle"
            fill="#0B2240"
            fontSize="6.2"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            LIFEIN
          </text>
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-bold tracking-tight ${
            variant === 'dark' ? 'text-white text-[15px]' : 'text-ink text-[15px]'
          }`}
        >
          Lifein Multispeciality Hospital
        </span>
        {variant === 'dark' && (
          <span className="block text-[11px] text-slate-300 mt-0.5">
            Rahuri, District Ahilyanagar
          </span>
        )}
      </div>
    </div>
  );
}
