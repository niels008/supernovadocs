# Button Component Specification
**Complete YDS Button Implementation Guide**

---

## Overview

Buttons are the primary interactive elements for triggering actions. They must follow exact YDS specifications for size, spacing, colors, and states.

---

## Variants

1. **Primary** - Main actions (green)
2. **Secondary** - Alternative actions (green outline)
3. **Default** - Standard actions (white with grey border)
4. **Tertiary** - Text-only actions
5. **Destructive** - Delete/remove actions (red)

---

## Specifications

### Default Size: **Small** (32px)
Unless explicitly requested otherwise, ALL buttons use size="small"

| Property | Value |
|----------|-------|
| Height | `32px` (`--dimension-small`) |
| Font Size | `14px` |
| Font Family | `Open Sans` |
| Horizontal Padding | `16px` (`--padding-lg`) |
| Border Radius | `8px` (`--radius-button`) |
| Icon + Text Gap | `8px` (`--padding-sm`) |

### Large Size: **Large** (48px)
Only use when explicitly requested

| Property | Value |
|----------|-------|
| Height | `48px` (`--dimension-large`) |
| Font Size | `14px` (same as small) |
| Horizontal Padding | `16px` (`--padding-lg`) |

---

## Base Implementation

### Primary Button (Green)

```tsx
<button
  type="button"
  className="
    inline-flex
    items-center
    justify-center
    h-[var(--dimension-small)]
    px-[var(--padding-lg)]
    gap-[var(--padding-sm)]
    text-[14px]
    font-['Open_Sans']
    font-normal
    bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
    hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)]
    active:bg-[var(--theme-button-confirmatory-primary-surface-pressed)]
    text-[var(--theme-button-confirmatory-primary-text-default)]
    border
    border-[var(--theme-button-confirmatory-primary-border-enabled)]
    hover:border-[var(--theme-button-confirmatory-primary-border-hover)]
    focus:border-[var(--theme-button-confirmatory-primary-border-focused)]
    focus:ring-[3px]
    focus:ring-[var(--theme-ref-border-focused)]/20
    focus:outline-none
    rounded-[var(--radius-button)]
    shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]
    transition-all
    duration-200
    active:scale-95
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
  "
>
  Button Text
</button>
```

### Secondary Button (Green Outline)

```tsx
<button
  type="button"
  className="
    inline-flex
    items-center
    justify-center
    h-[var(--dimension-small)]
    px-[var(--padding-lg)]
    gap-[var(--padding-sm)]
    text-[14px]
    font-['Open_Sans']
    font-bold
    bg-transparent
    hover:bg-[var(--theme-ref-fill-default-hover)]
    text-[var(--theme-ref-text-emphasis)]
    border-2
    border-[var(--theme-ref-border-primary-enabled)]
    hover:border-[var(--theme-ref-border-primary-enabled)]
    focus:border-[var(--theme-ref-border-focused)]
    focus:ring-[3px]
    focus:ring-[var(--theme-ref-border-focused)]/20
    focus:outline-none
    rounded-[var(--radius-button)]
    shadow-sm
    transition-all
    duration-200
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
  "
>
  Button Text
</button>
```

### Default Button (White)

```tsx
<button
  type="button"
  className="
    inline-flex
    items-center
    justify-center
    h-[var(--dimension-small)]
    px-[var(--padding-lg)]
    gap-[var(--padding-sm)]
    text-[14px]
    font-['Open_Sans']
    font-bold
    bg-[var(--theme-ref-fill-default-enabled)]
    hover:bg-[var(--theme-ref-fill-default-hover)]
    text-[var(--theme-ref-text-default)]
    border
    border-[var(--theme-ref-border-default-enabled)]
    hover:border-[var(--theme-ref-border-default-hover)]
    focus:border-[var(--theme-ref-border-focused)]
    focus:ring-[3px]
    focus:ring-[var(--theme-ref-border-focused)]/20
    focus:outline-none
    rounded-[var(--radius-button)]
    shadow-sm
    transition-all
    duration-200
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
  "
>
  Button Text
</button>
```

### Tertiary Button (Text Only)

```tsx
<button
  type="button"
  className="
    inline-flex
    items-center
    justify-center
    h-[var(--dimension-small)]
    px-0
    gap-[var(--padding-sm)]
    text-[14px]
    font-['Open_Sans']
    font-bold
    bg-transparent
    text-[var(--theme-ref-text-emphasis)]
    border-none
    shadow-none
    hover:underline
    focus:border-[var(--theme-ref-border-focused)]
    focus:ring-[3px]
    focus:ring-[var(--theme-ref-border-focused)]/20
    focus:outline-none
    transition-all
    duration-200
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
  "
>
  Button Text
</button>
```

### Destructive Button (Red)

```tsx
<button
  type="button"
  className="
    inline-flex
    items-center
    justify-center
    h-[var(--dimension-small)]
    px-[var(--padding-lg)]
    gap-[var(--padding-sm)]
    text-[14px]
    font-['Open_Sans']
    font-normal
    bg-[var(--theme-button-destructive-primary-surface-enabled)]
    hover:bg-[var(--theme-button-destructive-primary-surface-hover)]
    active:bg-[var(--theme-button-destructive-primary-surface-pressed)]
    text-[var(--theme-button-destructive-primary-text-default)]
    border
    border-[var(--theme-button-destructive-primary-border-enabled)]
    hover:border-[var(--theme-button-destructive-primary-border-hover)]
    focus:border-[var(--theme-button-destructive-primary-border-focused)]
    focus:ring-[3px]
    focus:ring-[var(--theme-ref-border-focused)]/20
    focus:outline-none
    rounded-[var(--radius-button)]
    shadow-[0px_2px_4px_0px_rgba(204,51,76,0.16)]
    transition-all
    duration-200
    active:scale-95
    disabled:opacity-50
    disabled:cursor-not-allowed
    cursor-pointer
  "
>
  Delete
</button>
```

---

## Button with Icon

### Icon + Text (Left Icon)

```tsx
<button className="...">
  <Plus size={16} className="flex-shrink-0" />
  <span>Add Item</span>
</button>
```

### Icon + Text (Right Icon)

```tsx
<button className="...">
  <span>Next</span>
  <ChevronRight size={16} className="flex-shrink-0" />
</button>
```

### Icon Only

```tsx
<button 
  className="..."
  aria-label="Close"
>
  <X size={16} />
</button>
```

**Important:** Icon-only buttons MUST have `aria-label`

---

## Full Component Implementation

```tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'default' | 'tertiary' | 'destructive';
  size?: 'small' | 'large';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'default',
      size = 'small',
      icon,
      iconPosition = 'left',
      children,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'inline-flex items-center justify-center font-[\'Open_Sans\'] rounded-[var(--radius-button)] transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus:ring-[3px]';

    const sizeClasses = {
      small:
        'h-[var(--dimension-small)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]',
      large:
        'h-[var(--dimension-large)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]',
    };

    const variantClasses = {
      primary:
        'bg-[var(--theme-button-confirmatory-primary-surface-enabled)] hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)] active:bg-[var(--theme-button-confirmatory-primary-surface-pressed)] text-[var(--theme-button-confirmatory-primary-text-default)] border border-[var(--theme-button-confirmatory-primary-border-enabled)] hover:border-[var(--theme-button-confirmatory-primary-border-hover)] focus:border-[var(--theme-button-confirmatory-primary-border-focused)] focus:ring-[var(--theme-ref-border-focused)]/20 font-normal shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]',
      secondary:
        'bg-transparent hover:bg-[var(--theme-ref-fill-default-hover)] text-[var(--theme-ref-text-emphasis)] border-2 border-[var(--theme-ref-border-primary-enabled)] focus:border-[var(--theme-ref-border-focused)] focus:ring-[var(--theme-ref-border-focused)]/20 font-bold shadow-sm',
      default:
        'bg-[var(--theme-ref-fill-default-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-default-enabled)] hover:border-[var(--theme-ref-border-default-hover)] focus:border-[var(--theme-ref-border-focused)] focus:ring-[var(--theme-ref-border-focused)]/20 font-bold shadow-sm',
      tertiary:
        'bg-transparent text-[var(--theme-ref-text-emphasis)] border-none shadow-none hover:underline focus:border-[var(--theme-ref-border-focused)] focus:ring-[var(--theme-ref-border-focused)]/20 font-bold px-0',
      destructive:
        'bg-[var(--theme-button-destructive-primary-surface-enabled)] hover:bg-[var(--theme-button-destructive-primary-surface-hover)] active:bg-[var(--theme-button-destructive-primary-surface-pressed)] text-[var(--theme-button-destructive-primary-text-default)] border border-[var(--theme-button-destructive-primary-border-enabled)] hover:border-[var(--theme-button-destructive-primary-border-hover)] focus:border-[var(--theme-button-destructive-primary-border-focused)] focus:ring-[var(--theme-ref-border-focused)]/20 font-normal shadow-[0px_2px_4px_0px_rgba(204,51,76,0.16)]',
    };

    const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

    return (
      <button ref={ref} type={type} className={combinedClasses} {...props}>
        {icon && iconPosition === 'left' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        {children}
        {icon && iconPosition === 'right' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
```

---

## Usage Examples

### Basic Primary Button
```tsx
<Button variant="primary">Save Changes</Button>
```

### Button with Left Icon
```tsx
<Button variant="primary" icon={<Plus size={16} />}>
  Add Item
</Button>
```

### Button with Right Icon
```tsx
<Button variant="primary" icon={<ChevronRight size={16} />} iconPosition="right">
  Next Step
</Button>
```

### Large Button
```tsx
<Button variant="primary" size="large">
  Large Button
</Button>
```

### Disabled Button
```tsx
<Button variant="primary" disabled>
  Disabled
</Button>
```

### Destructive Action
```tsx
<Button variant="destructive">
  Delete Account
</Button>
```

---

## Validation Checklist

When implementing a button, verify:

- [ ] Uses correct variant tokens
- [ ] Default size is `small` unless specified
- [ ] Font family is `font-['Open_Sans']`
- [ ] Font size is `text-[14px]`
- [ ] Has focus ring with blue border
- [ ] Has hover state
- [ ] Has active/pressed state
- [ ] Has disabled state with opacity-50
- [ ] Icon-only buttons have `aria-label`
- [ ] Uses `var(--dimension-small)` for height
- [ ] Uses `var(--padding-lg)` for horizontal padding
- [ ] Uses `var(--radius-button)` for border radius
- [ ] Has `transition-all` for smooth states
- [ ] Has `cursor-pointer` and `disabled:cursor-not-allowed`

---

## Common Mistakes

### ❌ Wrong: Missing Font Family
```tsx
<button className="text-[14px] font-bold">
```

### ✅ Correct:
```tsx
<button className="text-[14px] font-['Open_Sans'] font-bold">
```

### ❌ Wrong: Hardcoded Height
```tsx
<button className="h-8">
```

### ✅ Correct:
```tsx
<button className="h-[var(--dimension-small)]">
```

### ❌ Wrong: Missing Focus Ring
```tsx
<button className="bg-green-600">
```

### ✅ Correct:
```tsx
<button className="
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
">
```

---

**Always use this specification when generating button code. Copy the base implementation and customize as needed.**
