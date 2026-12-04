import type { ReactNode } from 'react';

function PumpkinArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" aria-hidden="true">
      <g stroke="#F97316" strokeWidth="2" strokeLinecap="round">
        <path d="M96 52c-3-8 2-14 8-14s11 6 8 14" />
        <path d="M104 46c-1 6-1 14 0 20" />
        <ellipse cx="104" cy="86" rx="42" ry="28" opacity="0.9" />
        <ellipse cx="104" cy="86" rx="26" ry="28" opacity="0.6" />
        <path d="M104 58v56" opacity="0.6" />
        <ellipse cx="104" cy="86" rx="10" ry="28" opacity="0.4" />
      </g>
      <g stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" opacity="0.45">
        <ellipse cx="182" cy="98" rx="18" ry="12" />
        <path d="M182 86c-1-3 1-5 3-4" />
        <ellipse cx="30" cy="94" rx="12" ry="8" />
        <path d="M30 86c0-2 1-3 2-3" />
      </g>
    </svg>
  );
}

function Card({ children, className = '', accent = false }: { children: ReactNode; className?: string; accent?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-[#332E29] dark:bg-[#1F1C18] ${className}`}
    >
      {accent && (
        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#F97316] to-[#EA580C]" />
      )}
      {children}
    </div>
  );
}

export { PumpkinArt, Card };
