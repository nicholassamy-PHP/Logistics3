import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Card({ title, subtitle, badge, children, className = '', noPadding = false }: CardProps) {
  return (
    <div className={`bg-[#1a2235] border border-[#2a3654] rounded-xl ${className}`}>
      {(title || badge) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a3654]">
          <div>
            {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          {badge}
        </div>
      )}
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
    </div>
  );
}
