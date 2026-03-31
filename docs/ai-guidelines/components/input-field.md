# Input Field Component Specification
**Complete YDS Input Field Implementation Guide**

---

## Overview

Input fields are form elements for single-line text entry. They must include proper labels, states, and validation feedback.

---

## Specifications

| Property | Value |
|----------|-------|
| Height | `32px` (`--dimension-small`) |
| Font Size | `14px` |
| Font Family | `Open Sans` |
| Horizontal Padding | `12px` (`--padding-md`) |
| Border Radius | `8px` (`--radius-input`) |
| Border Width | `1px` |
| Label Font Size | `13px` |
| Label Font Weight | `medium` (500) |
| Helper Text Size | `12px` |
| Error Text Size | `12px` |

---

## Base Implementation

```tsx
<div className="flex flex-col gap-[var(--gap-sm)] w-full">
  {/* Label */}
  <label
    htmlFor="input-id"
    className="text-[13px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]"
  >
    Label Text
  </label>

  {/* Input Field */}
  <input
    id="input-id"
    type="text"
    placeholder="Placeholder text"
    className="
      w-full
      h-[var(--dimension-small)]
      px-[var(--padding-md)]
      text-[14px]
      font-['Open_Sans']
      bg-[var(--theme-ref-fill-default-enabled)]
      text-[var(--theme-ref-text-default)]
      border
      border-[var(--theme-ref-border-moderate)]
      hover:border-[var(--theme-ref-border-default-hover)]
      focus:border-[var(--theme-ref-border-focused)]
      focus:ring-[3px]
      focus:ring-[var(--theme-ref-border-focused)]/20
      rounded-[var(--radius-input)]
      outline-none
      transition-all
      duration-200
      placeholder:text-[var(--theme-ref-text-secondary)]
      disabled:opacity-50
      disabled:cursor-not-allowed
      disabled:bg-[var(--theme-ref-fill-default-muted)]
    "
  />

  {/* Helper Text (Optional) */}
  <span className="text-[12px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]">
    Helper text goes here
  </span>
</div>
```

---

## With Error State

```tsx
<div className="flex flex-col gap-[var(--gap-sm)] w-full">
  <label
    htmlFor="input-error"
    className="text-[13px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]"
  >
    Email Address
  </label>

  <input
    id="input-error"
    type="email"
    aria-invalid="true"
    aria-describedby="error-message"
    className="
      w-full
      h-[var(--dimension-small)]
      px-[var(--padding-md)]
      text-[14px]
      font-['Open_Sans']
      bg-[var(--theme-ref-fill-default-enabled)]
      text-[var(--theme-ref-text-default)]
      border
      border-[var(--theme-button-destructive-primary-border-enabled)]
      focus:border-[var(--theme-ref-border-focused)]
      focus:ring-[3px]
      focus:ring-[var(--theme-ref-border-focused)]/20
      rounded-[var(--radius-input)]
      outline-none
      transition-all
      placeholder:text-[var(--theme-ref-text-secondary)]
    "
  />

  <span
    id="error-message"
    className="text-[12px] font-['Open_Sans'] text-[var(--theme-button-destructive-primary-surface-enabled)]"
  >
    Please enter a valid email address
  </span>
</div>
```

---

## Full Component Implementation

```tsx
import React, { forwardRef } from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  fullWidth?: boolean;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, helperText, error, fullWidth = true, className = '', id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = `${inputId}-error`;

    return (
      <div className={`flex flex-col gap-[var(--gap-sm)] ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-[13px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          className={`
            w-full
            h-[var(--dimension-small)]
            px-[var(--padding-md)]
            text-[14px]
            font-['Open_Sans']
            bg-[var(--theme-ref-fill-default-enabled)]
            text-[var(--theme-ref-text-default)]
            border
            ${
              error
                ? 'border-[var(--theme-button-destructive-primary-border-enabled)]'
                : 'border-[var(--theme-ref-border-moderate)] hover:border-[var(--theme-ref-border-default-hover)]'
            }
            focus:border-[var(--theme-ref-border-focused)]
            focus:ring-[3px]
            focus:ring-[var(--theme-ref-border-focused)]/20
            rounded-[var(--radius-input)]
            outline-none
            transition-all
            duration-200
            placeholder:text-[var(--theme-ref-text-secondary)]
            disabled:opacity-50
            disabled:cursor-not-allowed
            disabled:bg-[var(--theme-ref-fill-default-muted)]
            ${className}
          `}
          {...props}
        />

        {(error || helperText) && (
          <span
            id={error ? errorId : undefined}
            className={`
              text-[12px]
              font-['Open_Sans']
              ${
                error
                  ? 'text-[var(--theme-button-destructive-primary-surface-enabled)]'
                  : 'text-[var(--theme-ref-text-secondary)]'
              }
            `}
          >
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
```

---

## Usage Examples

### Basic Input
```tsx
<InputField
  label="Full Name"
  placeholder="Enter your full name"
/>
```

### With Helper Text
```tsx
<InputField
  label="Username"
  placeholder="Choose a username"
  helperText="Must be 3-20 characters"
/>
```

### With Error
```tsx
<InputField
  label="Email"
  type="email"
  placeholder="email@example.com"
  error="Please enter a valid email address"
/>
```

### Disabled State
```tsx
<InputField
  label="Disabled Field"
  disabled
  value="Cannot edit"
/>
```

### With Value
```tsx
<InputField
  label="Email"
  type="email"
  value="john@example.com"
  onChange={(e) => setValue(e.target.value)}
/>
```

---

## Input Types

### Text Input (Default)
```tsx
<InputField type="text" label="Name" />
```

### Email Input
```tsx
<InputField type="email" label="Email Address" />
```

### Password Input
```tsx
<InputField type="password" label="Password" />
```

### Number Input
```tsx
<InputField type="number" label="Age" min="0" max="120" />
```

### Date Input
```tsx
<InputField type="date" label="Birth Date" />
```

---

## Validation Checklist

- [ ] Has associated `<label>` with matching `htmlFor` and `id`
- [ ] Uses `font-['Open_Sans']` for all text
- [ ] Label is `text-[13px]` and `font-medium`
- [ ] Input is `text-[14px]`
- [ ] Height is `h-[var(--dimension-small)]` (32px)
- [ ] Padding is `px-[var(--padding-md)]` (12px)
- [ ] Has focus ring with blue border
- [ ] Has hover state
- [ ] Has disabled state
- [ ] Error state uses red border
- [ ] Helper/error text is `text-[12px]`
- [ ] Has `aria-invalid` when error present
- [ ] Has `aria-describedby` linking to error message
- [ ] Placeholder uses secondary text color
- [ ] Uses `outline-none` (focus ring handles it)

---

## Common Mistakes

### ❌ Wrong: No Label
```tsx
<input placeholder="Enter name" />
```

### ✅ Correct:
```tsx
<label htmlFor="name-input">Name</label>
<input id="name-input" />
```

### ❌ Wrong: Missing Focus Ring
```tsx
<input className="border border-gray-300" />
```

### ✅ Correct:
```tsx
<input className="
  border border-[var(--theme-ref-border-moderate)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
" />
```

### ❌ Wrong: Hardcoded Sizes
```tsx
<input className="h-8 px-3 text-sm" />
```

### ✅ Correct:
```tsx
<input className="h-[var(--dimension-small)] px-[var(--padding-md)] text-[14px]" />
```

---

**Always use this specification when generating input field code.**
