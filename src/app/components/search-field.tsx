import React, { InputHTMLAttributes, forwardRef } from 'react';
import { Search } from 'lucide-react';

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  fullWidth?: boolean;
  showIcon?: boolean;
}

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  ({ 
    fullWidth = false,
    showIcon = true,
    className = '',
    placeholder = 'Search...',
    ...props 
  }, ref) => {
    return (
      <div className={`relative ${fullWidth ? 'w-full' : 'w-64'}`}>
        {showIcon && (
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-ref-text-secondary)]" 
            size={16}
          />
        )}
        <input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className={`
            bg-[var(--input-background)]
            border
            border-[var(--theme-ref-border-moderate)]
            rounded-3xl
            h-8
            w-full
            transition-all
            outline-none
            text-[var(--theme-ref-text-default)]
            placeholder:text-[var(--theme-ref-text-secondary)]
            hover:border-[var(--theme-ref-border-strong)]
            focus:ring-2
            focus:ring-[var(--ring)]
            focus:border-[var(--ring)]
            ${showIcon ? 'pl-10 pr-4' : 'px-4'}
            ${className}
          `}
          style={{ 
            fontFamily: 'Open Sans, sans-serif',
            fontSize: '14px',
            fontWeight: 400,
            paddingLeft: showIcon ? '40px' : '16px',
            paddingRight: '16px',
            boxShadow: '0px 2px 4px 0px rgba(27, 56, 76, 0.12)'
          }}
          {...props}
        />
      </div>
    );
  }
);

SearchField.displayName = 'SearchField';