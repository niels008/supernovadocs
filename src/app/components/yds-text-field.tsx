import React from 'react';

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  description?: string;
  isMandatory?: boolean;
  isTextArea?: boolean;
  error?: string;
  charLimit?: number;
}

/**
 * TextField component based on Youforce Design System (YDS)
 * Following the structure from Figma: 
 * Text Field: Label -> Description -> Field (Input)
 * Text Area: Label -> Description -> Field (TextArea) -> Character Counter
 */
export const TextField: React.FC<TextFieldProps> = ({
  label,
  description,
  isMandatory = false,
  isTextArea = false,
  error,
  charLimit,
  className = "",
  value,
  onChange,
  ...props
}) => {
  const InputComponent = isTextArea ? 'textarea' : 'input';
  const currentValue = String(value || '');
  
  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <div className="flex items-center gap-1">
          {isMandatory && (
            <span className="text-[var(--theme-ref-text-error-moderate)] text-sm font-['Open_Sans']">*</span>
          )}
          <label className="text-sm font-semibold font-['Open_Sans'] text-[var(--theme-ref-text-default)]">
            {label}
          </label>
        </div>
      )}
      
      {description && (
        <p className="text-xs font-['Open_Sans'] text-[var(--theme-ref-text-secondary)] -mt-1 leading-tight">
          {description}
        </p>
      )}
      
      <div className="relative group">
        <InputComponent
          className={`
            w-full px-4 py-3 rounded-[var(--radius-input,4px)] 
            font-['Open_Sans'] text-sm
            bg-[var(--theme-ref-fill-default-enabled)]
            border border-[var(--theme-ref-border-default-enabled)]
            text-[var(--theme-ref-text-default)]
            placeholder:text-[var(--theme-ref-text-disabled)]
            focus:outline-none focus:ring-1 focus:ring-[var(--theme-ref-border-emphasis)]
            hover:border-[var(--theme-ref-border-default-hover)]
            transition-all duration-200
            ${isTextArea ? 'min-h-[100px] resize-none pb-8' : 'h-10'}
            ${error ? 'border-[var(--theme-ref-border-error-moderate)] focus:ring-[var(--theme-ref-border-error-moderate)]' : ''}
            disabled:bg-[var(--theme-ref-fill-default-disabled)] disabled:text-[var(--theme-ref-text-disabled)] disabled:cursor-not-allowed
          `}
          value={value}
          onChange={onChange}
          {...(props as any)}
        />
        
        {/* Resize/Expand icon placeholder for Textarea as per YDS spec */}
        {isTextArea && (
          <div className="absolute bottom-2 right-2 flex items-center pointer-events-none opacity-40">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="2" cy="6" r="1" fill="currentColor" className="text-[var(--theme-ref-text-disabled)]" />
              <circle cx="6" cy="6" r="1" fill="currentColor" className="text-[var(--theme-ref-text-disabled)]" />
              <circle cx="6" cy="2" r="1" fill="currentColor" className="text-[var(--theme-ref-text-disabled)]" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex justify-between items-start -mt-1">
        {error ? (
          <p className="text-[10px] font-bold text-[var(--theme-ref-text-error-moderate)] uppercase tracking-tight">
            {error}
          </p>
        ) : <div />}

        {isTextArea && charLimit && (
          <div className="flex items-center gap-1 text-[13px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]">
            <span>{currentValue.length}</span>
            <span className="text-[var(--theme-ref-text-disabled)]">/</span>
            <span>{charLimit}</span>
          </div>
        )}
      </div>
    </div>
  );
};
