import React from 'react';

/**
 * PageHeader Component
 * Reusable header component adhering to Youforce Design System (YDS)
 * Uses only design system CSS variables and approved fonts (Ubuntu, Open Sans)
 */

interface PageHeaderProps {
  title: string;
  /** Variant determines the styling */
  variant?: 'primary' | 'secondary' | 'uppercase';
  /** Optional subtitle or description */
  subtitle?: string;
  /** Optional action button or element to display on the right */
  action?: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
}

export const PageHeader = ({ 
  title, 
  variant = 'primary',
  subtitle,
  action,
  className = '' 
}: PageHeaderProps) => {
  
  const variantStyles = {
    // Main page headers - Ubuntu font with blue color
    primary: "font-['Ubuntu'] text-[#116fae] text-[24px] leading-normal",
    // Secondary headers - slightly smaller
    secondary: "font-['Ubuntu'] text-[#116fae] text-[22px] font-bold",
    // Uppercase variant for dashboard-style headers
    uppercase: "font-['Open_Sans'] text-[var(--theme-ref-text-emphasis)] uppercase tracking-tight text-[22px]"
  };

  const fontFeatureSettings = variant === 'primary' ? { fontFeatureSettings: "'ss04'" } : {};

  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div>
        <h1 
          className={`${variantStyles[variant]} normal-case`}
          style={{ ...fontFeatureSettings, textTransform: 'none' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-[var(--theme-ref-text-secondary)] font-['Open_Sans'] mt-1">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};