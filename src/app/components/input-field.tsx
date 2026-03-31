import React, { InputHTMLAttributes, forwardRef } from 'react';

export interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  mandatory?: boolean;
  helperText?: string;
  error?: string;
  fullWidth?: boolean;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ 
    label, 
    mandatory = false, 
    helperText, 
    error, 
    fullWidth = false,
    disabled = false,
    readOnly = false,
    className = '',
    ...props 
  }, ref) => {
    const hasError = Boolean(error);
    
    return (
      <div className={`flex flex-col gap-2 ${fullWidth ? 'w-full' : 'w-64'}`}>
        {/* Label */}
        {label && (
          <div className="flex items-start gap-0">
            {mandatory && (
              <span 
                className="text-[#a12036]"
                style={{ 
                  fontFamily: 'Open Sans, sans-serif',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: 'auto'
                }}
              >
                *
              </span>
            )}
            <label 
              className="text-[#252626]"
              style={{ 
                fontFamily: 'Open Sans, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                lineHeight: 'auto'
              }}
            >
              {label}
            </label>
          </div>
        )}

        {/* Helper Text */}
        {helperText && !hasError && (
          <div 
            className="text-[#6b6b6b]"
            style={{ 
              fontFamily: 'Open Sans, sans-serif',
              fontSize: '13px',
              fontWeight: 400,
              lineHeight: 'auto'
            }}
          >
            {helperText}
          </div>
        )}

        {/* Error Text */}
        {hasError && (
          <div 
            className="text-[#a12036]"
            style={{ 
              fontFamily: 'Open Sans, sans-serif',
              fontSize: '13px',
              fontWeight: 400,
              lineHeight: 'auto'
            }}
          >
            {error}
          </div>
        )}

        {/* Input Field */}
        <input
          ref={ref}
          disabled={disabled}
          readOnly={readOnly}
          className={`
            bg-white
            px-4 py-2
            rounded
            border
            transition-colors
            ${hasError 
              ? 'border-[#a12036] focus:border-[#a12036] focus:ring-1 focus:ring-[#a12036]' 
              : 'border-[#8a8a8a] hover:border-[#6b6b6b] focus:border-[#1482cc] focus:ring-1 focus:ring-[#1482cc]'
            }
            ${disabled 
              ? 'bg-[#f5f5f5] text-[#6b6b6b] cursor-not-allowed' 
              : 'bg-white text-[#252626]'
            }
            ${readOnly 
              ? 'bg-white text-[#252626] cursor-default' 
              : ''
            }
            text-[14px]
            outline-none
            ${className}
          `}
          style={{ 
            fontFamily: 'Open Sans, sans-serif',
            fontWeight: 400,
            borderRadius: '4px',
            paddingLeft: '16px',
            paddingRight: '8px',
            paddingTop: '8px',
            paddingBottom: '8px'
          }}
          {...props}
        />
      </div>
    );
  }
);

InputField.displayName = 'InputField';
