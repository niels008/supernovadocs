import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

/**
 * QuantitySelector component based on Youforce Design System (YDS)
 * Following the structure from Figma: Stepper (Minus) | Input Field | Stepper (Plus)
 */
export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  onChange,
  min = 1,
  max = 12,
  disabled = false,
}) => {
  const handleDecrement = () => {
    if (!disabled && value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (!disabled && value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {/* Stepper Minus */}
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        className="flex items-center justify-center w-8 h-8 p-2 rounded-lg transition-colors text-[var(--theme-ref-text-secondary)] hover:bg-[var(--theme-ref-fill-default-hover)] active:bg-[var(--theme-ref-fill-default-pressed)] disabled:opacity-30 disabled:cursor-not-allowed !shadow-none"
      >
        <Minus size={16} />
      </button>

      {/* Input Field */}
      <div className="flex items-center justify-center w-10 h-8 border border-[var(--theme-ref-border-default-enabled)] rounded-[var(--radius-input,4px)] bg-[var(--theme-ref-fill-default-enabled)]">
        <span className="text-sm font-['Open_Sans'] text-[var(--theme-ref-text-default)] select-none">
          {value}
        </span>
      </div>

      {/* Stepper Plus */}
      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        className="flex items-center justify-center w-8 h-8 p-2 rounded-lg transition-colors text-[var(--theme-ref-text-secondary)] hover:bg-[var(--theme-ref-fill-default-hover)] active:bg-[var(--theme-ref-fill-default-pressed)] disabled:opacity-30 disabled:cursor-not-allowed !shadow-none"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};
