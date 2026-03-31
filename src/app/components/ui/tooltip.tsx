import React from 'react';

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const Tooltip = ({ 
  children, 
  content, 
  title, 
  icon,
  className = "" 
}: TooltipProps) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div className="relative inline-block">
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="cursor-pointer"
      >
        {children}
      </div>

      {isHovered && (
        <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200 ${className}`}>
          <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-xl p-4 shadow-2xl min-w-[180px]">
            {(title || icon) && (
              <div className="flex items-center gap-2 mb-2 text-[var(--theme-ref-text-emphasis)]">
                {icon && <span className="shrink-0">{icon}</span>}
                {title && <span className="text-[10px] font-bold uppercase tracking-widest">{title}</span>}
              </div>
            )}
            <div className="text-sm">
              {content}
            </div>
            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2.5 h-2.5 bg-[var(--theme-ref-fill-default-enabled)] border-r border-b border-[var(--theme-ref-border-moderate)] rotate-45" />
          </div>
        </div>
      )}
    </div>
  );
};
