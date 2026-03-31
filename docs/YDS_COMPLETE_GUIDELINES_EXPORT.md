# Youforce Design System (YDS) - Complete Guidelines Export
**Version:** 1.0  
**Date:** March 31, 2026  
**Project:** Talent Matrix Application

---

## Table of Contents
1. [Core Principles](#core-principles)
2. [CSS Variables Reference](#css-variables-reference)
3. [Typography System](#typography-system)
4. [Color Token System](#color-token-system)
5. [Component Guidelines](#component-guidelines)
6. [Spacing & Sizing](#spacing--sizing)
7. [Implementation Rules](#implementation-rules)
8. [Code Examples](#code-examples)

---

## Core Principles

### 🎨 Design System Philosophy

#### Rule #1: Always Use CSS Variables
**NEVER** use hardcoded values for:
- Colors (hex, rgb, named colors)
- Spacing (px values for padding/margin)
- Font sizes (text-sm, text-lg, etc.)
- Border radius (rounded-sm, rounded-lg, etc.)

**ALWAYS** use CSS variables:
```tsx
// ❌ WRONG
<div className="bg-[#116fae] text-lg p-4 rounded-lg">

// ✅ CORRECT
<div className="bg-[var(--theme-ref-fill-brand-primary)] text-[20px] p-[var(--padding-lg)] rounded-[var(--radius-card)]">
```

#### Rule #2: Semantic Tokens Only
**NEVER** use Global/Core primitive tokens directly in components:
```tsx
// ❌ FORBIDDEN
<div className="bg-[var(--global-yds-green-70)]">

// ✅ CORRECT
<div className="bg-[var(--theme-ref-fill-primary-enabled)]">
```

#### Rule #3: Explicit Typography
**ALWAYS** declare font-family explicitly:
```tsx
// ❌ WRONG
<span className="font-bold">Text</span>

// ✅ CORRECT
<span className="font-['Open_Sans'] font-bold">Text</span>
```

---

## CSS Variables Reference

### Complete Token List

#### Text Colors
```css
--theme-ref-text-default          /* #252626 - Primary text */
--theme-ref-text-inverse          /* #ffffff - White text on dark backgrounds */
--theme-ref-text-secondary        /* #8a8a8a - Secondary/muted text */
--theme-ref-text-emphasis         /* #2d7048 - Emphasized/primary green text */
--theme-ref-text-links            /* #116fae - Link text */
--theme-ref-text-disabled         /* #c0c0c0 - Disabled text */
--theme-ref-text-brand-primary    /* #116fae - Brand blue text */
--theme-ref-text-warning-strong   /* #D17D00 - Warning text */
--theme-ref-text-link             /* #007aca - Link color */
--theme-ref-text-link-hover       /* #0087E0 - Link hover color */
```

#### Fill/Background Colors
```css
--theme-ref-fill-default-enabled  /* #ffffff - Default white background */
--theme-ref-fill-default-muted    /* #f7f7f7 - Muted/light grey background */
--theme-ref-fill-default-hover    /* #d2eafa - Hover state background */
--theme-ref-fill-primary-enabled  /* #2d7048 - Primary green fill */
--theme-ref-fill-primary-hover    /* #28633f - Primary hover state */
--theme-ref-fill-brand-primary    /* #116fae - Brand blue fill */
--theme-ref-fill-brand-secondary  /* #0d5788 - Brand blue secondary */
--theme-ref-fill-warning-strong   /* #D17D00 - Strong warning fill */
--theme-ref-fill-warning-moderate /* #C26800 - Moderate warning fill */
--theme-ref-fill-overlay          /* rgba(37, 38, 38, 0.5) - Modal overlay */
--theme-ref-fill-info-weak        /* Light blue info background */
```

#### Border Colors
```css
--theme-ref-border-default-enabled /* #dadada - Default border */
--theme-ref-border-default-hover   /* #1482cc - Hover border */
--theme-ref-border-moderate        /* #dadada - Moderate border */
--theme-ref-border-strong          /* #c0c0c0 - Strong/prominent border */
--theme-ref-border-focused         /* #1482cc - Focus ring color */
--theme-ref-border-weak            /* #f7f7f7 - Weak/subtle border */
--theme-ref-border-primary-enabled /* #2d7048 - Primary green border */
```

#### Button Tokens - Primary
```css
--theme-button-confirmatory-primary-surface-enabled   /* #2d7048 */
--theme-button-confirmatory-primary-surface-hover     /* #28633f */
--theme-button-confirmatory-primary-surface-focused   /* #2d7048 */
--theme-button-confirmatory-primary-surface-pressed   /* #254934 */
--theme-button-confirmatory-primary-surface-disabled  /* #ffffff */
--theme-button-confirmatory-primary-border-enabled    /* #2d7048 */
--theme-button-confirmatory-primary-border-hover      /* #28633f */
--theme-button-confirmatory-primary-border-focused    /* #1482cc */
--theme-button-confirmatory-primary-border-pressed    /* #254934 */
--theme-button-confirmatory-primary-border-disabled   /* #c0c0c0 */
--theme-button-confirmatory-primary-text-default      /* #ffffff */
--theme-button-confirmatory-primary-text-disabled     /* #8a8a8a */
```

#### Button Tokens - Default/Secondary
```css
--theme-button-confirmatory-default-surface-enabled   /* #ffffff */
--theme-button-confirmatory-default-surface-hover     /* #d2eafa */
--theme-button-confirmatory-default-surface-pressed   /* #dadada */
--theme-button-confirmatory-default-border-enabled    /* #8a8a8a */
--theme-button-confirmatory-default-border-hover      /* #1482cc */
--theme-button-confirmatory-default-border-focused    /* #1482cc */
--theme-button-confirmatory-default-text-default      /* #252626 */
```

#### Button Tokens - Destructive
```css
--theme-button-destructive-primary-surface-enabled    /* #cc334c */
--theme-button-destructive-primary-surface-hover      /* #b22f43 */
--theme-button-destructive-primary-surface-pressed    /* #801f30 */
--theme-button-destructive-primary-border-enabled     /* #cc334c */
--theme-button-destructive-primary-border-hover       /* #c4314a */
--theme-button-destructive-primary-border-focused     /* #1482cc */
--theme-button-destructive-primary-text-default       /* #ffffff */
```

#### Spacing Tokens
```css
--padding-xs   /* 4px */
--padding-sm   /* 8px */
--padding-md   /* 12px */
--padding-lg   /* 16px */
--padding-xl   /* 24px */
--padding-2xl  /* 32px */
--padding-3xl  /* 48px */

--gap-xs       /* 4px */
--gap-sm       /* 8px */
--gap-md       /* 12px */
--gap-lg       /* 16px */
--gap-xl       /* 24px */
```

#### Sizing Tokens
```css
--dimension-small  /* 32px - Button/input small height */
--dimension-medium /* 40px - Button/input medium height */
--dimension-large  /* 48px - Button/input large height */
```

#### Border Radius Tokens
```css
--radius-button    /* 8px - Button radius */
--radius-card      /* 12px - Card radius */
--radius-input     /* 8px - Input field radius */
--radius-modal     /* 16px - Modal radius */
```

---

## Typography System

### Font Families
**ONLY use these two font families:**
```css
font-family: 'Open Sans', sans-serif;  /* Primary font for all UI */
font-family: 'Ubuntu', sans-serif;     /* Headings and emphasis */
```

### Font Size Scale
**NEVER use Tailwind size classes (text-sm, text-lg, etc.)**

Use explicit pixel values:
```tsx
text-[10px]   /* Extra small labels, captions */
text-[12px]   /* Small labels, helper text */
text-[13px]   /* Form labels */
text-[14px]   /* Body text, standard UI */
text-[16px]   /* Emphasized body text */
text-[20px]   /* Small headings, dialog titles */
text-[23px]   /* Medium headings */
text-[29px]   /* Large headings */
text-[37px]   /* Extra large headings */
```

### Font Weight Scale
```tsx
font-normal      /* 400 - Regular text */
font-medium      /* 500 - Slightly emphasized */
font-semibold    /* 600 - Emphasized text */
font-bold        /* 700 - Strong emphasis */
font-[700]       /* Explicit 700 weight */
```

### Typography Rules

#### Rule 1: Always Declare Font Family
```tsx
// ❌ WRONG
<h1 className="text-[20px] font-bold">Title</h1>

// ✅ CORRECT
<h1 className="text-[20px] font-['Open_Sans'] font-bold">Title</h1>
```

#### Rule 2: Use Pixel Values
```tsx
// ❌ WRONG
<p className="text-sm">Text</p>

// ✅ CORRECT
<p className="text-[14px] font-['Open_Sans']">Text</p>
```

#### Rule 3: Pair Weight with Family
```tsx
// ❌ WRONG
<span className="font-bold">Text</span>

// ✅ CORRECT
<span className="font-['Open_Sans'] font-bold">Text</span>
```

---

## Color Token System

### Token Hierarchy

```
Collection → Mode → Variable Group → Token Name
```

Example path: `$.Themes.Light.ref.text.default`

### Usage Guidelines

#### ✅ DO USE: Semantic Tokens
Use tokens from the `Themes` collection:
```tsx
// Text colors
text-[var(--theme-ref-text-default)]      // Primary text
text-[var(--theme-ref-text-secondary)]    // Muted text
text-[var(--theme-ref-text-emphasis)]     // Emphasized text

// Backgrounds
bg-[var(--theme-ref-fill-default-enabled)]  // White background
bg-[var(--theme-ref-fill-default-muted)]    // Grey background
bg-[var(--theme-ref-fill-primary-enabled)]  // Primary green

// Borders
border-[var(--theme-ref-border-moderate)]   // Standard border
border-[var(--theme-ref-border-focused)]    // Focus ring
```

#### ❌ DON'T USE: Primitive Tokens
Never use tokens from the `Global` collection:
```tsx
// ❌ FORBIDDEN
bg-[var(--global-yds-green-70)]
text-[var(--global-core-yds-blue-50)]
```

### State-Based Color Selection

#### Interactive Elements
```tsx
// Default state
bg-[var(--theme-ref-fill-primary-enabled)]

// Hover state
hover:bg-[var(--theme-ref-fill-primary-hover)]

// Focus state
focus:border-[var(--theme-ref-border-focused)]

// Disabled state
disabled:bg-[var(--theme-ref-fill-default-muted)]
disabled:text-[var(--theme-ref-text-disabled)]
```

---

## Component Guidelines

### Button Component

#### Specifications
All buttons must follow these rules:

1. **Default Size:** Always `size="small"` unless specified
2. **Font Family:** `font-['Open_Sans']`
3. **Font Size:** `text-[14px]`
4. **Height:** `h-[var(--dimension-small)]` (32px)
5. **Padding:** `px-[var(--padding-lg)]` (16px horizontal)
6. **Radius:** `rounded-[var(--radius-button)]` (8px)
7. **Shadow:** `shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]` for primary

#### Variants

**Primary Button:**
```tsx
<button className="
  inline-flex items-center justify-center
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
  border border-[var(--theme-button-confirmatory-primary-border-enabled)]
  hover:border-[var(--theme-button-confirmatory-primary-border-hover)]
  focus:border-[var(--theme-button-confirmatory-primary-border-focused)]
  rounded-[var(--radius-button)]
  shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]
  transition-all
  active:scale-95
  disabled:opacity-50
  disabled:cursor-not-allowed
  cursor-pointer
">
  Button Text
</button>
```

**Secondary Button:**
```tsx
<button className="
  inline-flex items-center justify-center
  h-[var(--dimension-small)]
  px-[var(--padding-lg)]
  gap-[var(--padding-sm)]
  text-[14px]
  font-['Open_Sans']
  font-bold
  bg-transparent
  hover:bg-[var(--theme-ref-fill-default-hover)]
  text-[var(--theme-ref-text-emphasis)]
  border-2 border-[var(--theme-ref-border-primary-enabled)]
  rounded-[var(--radius-button)]
  shadow-sm
  transition-all
  cursor-pointer
">
  Button Text
</button>
```

**Default Button:**
```tsx
<button className="
  inline-flex items-center justify-center
  h-[var(--dimension-small)]
  px-[var(--padding-lg)]
  gap-[var(--padding-sm)]
  text-[14px]
  font-['Open_Sans']
  font-bold
  bg-[var(--theme-ref-fill-default-enabled)]
  hover:bg-[var(--theme-ref-fill-default-hover)]
  text-[var(--theme-ref-text-default)]
  border border-[var(--theme-ref-border-default-enabled)]
  rounded-[var(--radius-button)]
  shadow-sm
  transition-all
  cursor-pointer
">
  Button Text
</button>
```

**Tertiary Button (Text Only):**
```tsx
<button className="
  inline-flex items-center justify-center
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
  transition-all
  cursor-pointer
">
  Button Text
</button>
```

### Input Field Component

#### Specifications
```tsx
<input className="
  w-full
  h-[var(--dimension-small)]
  px-[var(--padding-md)]
  text-[14px]
  font-['Open_Sans']
  bg-[var(--theme-ref-fill-default-enabled)]
  text-[var(--theme-ref-text-default)]
  border border-[var(--theme-ref-border-moderate)]
  hover:border-[var(--theme-ref-border-default-hover)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  rounded-[var(--radius-input)]
  outline-none
  transition-all
  placeholder:text-[var(--theme-ref-text-secondary)]
  disabled:opacity-50
  disabled:cursor-not-allowed
" />
```

### Dialog/Modal Component

#### Specifications
```tsx
<div className="
  fixed inset-0 z-50
  flex items-center justify-center
  bg-[var(--theme-ref-fill-overlay)]
">
  <div className="
    bg-[var(--theme-ref-fill-default-enabled)]
    border border-[var(--theme-ref-border-moderate)]
    rounded-[var(--radius-modal)]
    shadow-2xl
    w-full max-w-lg
    p-[var(--padding-2xl)]
  ">
    {/* Title */}
    <h2 className="
      text-[20px]
      font-['Open_Sans']
      font-medium
      text-[var(--theme-ref-text-default)]
      mb-[var(--padding-md)]
    ">
      Dialog Title
    </h2>
    
    {/* Description */}
    <p className="
      text-[14px]
      font-['Open_Sans']
      text-[var(--theme-ref-text-secondary)]
      mb-[var(--padding-xl)]
    ">
      Dialog description text
    </p>
    
    {/* Actions */}
    <div className="flex gap-[var(--gap-md)] justify-end">
      {/* Buttons */}
    </div>
  </div>
</div>
```

### Card Component

#### Specifications
```tsx
<div className="
  bg-[var(--theme-ref-fill-default-enabled)]
  border border-[var(--theme-ref-border-moderate)]
  rounded-[var(--radius-card)]
  p-[var(--padding-xl)]
  shadow-elevation-sm
  hover:shadow-elevation-md
  transition-all
">
  <h3 className="
    text-[16px]
    font-['Open_Sans']
    font-bold
    text-[var(--theme-ref-text-default)]
    mb-[var(--padding-sm)]
  ">
    Card Title
  </h3>
  
  <p className="
    text-[14px]
    font-['Open_Sans']
    text-[var(--theme-ref-text-secondary)]
  ">
    Card content
  </p>
</div>
```

---

## Spacing & Sizing

### Spacing Rules

#### Rule 1: Use Spacing Tokens for Padding
```tsx
// ❌ WRONG
<div className="p-4 px-6">

// ✅ CORRECT
<div className="p-[var(--padding-lg)] px-[var(--padding-xl)]">
```

#### Rule 2: Use Gap Tokens for Flex/Grid
```tsx
// ❌ WRONG
<div className="flex gap-4">

// ✅ CORRECT
<div className="flex gap-[var(--gap-lg)]">
```

#### Rule 3: Use Dimension Tokens for Heights
```tsx
// ❌ WRONG
<button className="h-8">

// ✅ CORRECT
<button className="h-[var(--dimension-small)]">
```

### Spacing Scale Reference

| Token | Value | Use Case |
|-------|-------|----------|
| `--padding-xs` | 4px | Minimal spacing |
| `--padding-sm` | 8px | Small spacing, gaps |
| `--padding-md` | 12px | Medium spacing |
| `--padding-lg` | 16px | Standard spacing |
| `--padding-xl` | 24px | Large spacing |
| `--padding-2xl` | 32px | Extra large spacing |
| `--padding-3xl` | 48px | Maximum spacing |

### Component Height Reference

| Token | Value | Use Case |
|-------|-------|----------|
| `--dimension-small` | 32px | Small buttons, inputs |
| `--dimension-medium` | 40px | Medium buttons, inputs |
| `--dimension-large` | 48px | Large buttons, inputs |

---

## Implementation Rules

### Critical Rules (MUST Follow)

#### 1. ✅ Always Use Semantic Tokens
```tsx
// ✅ CORRECT
bg-[var(--theme-ref-fill-primary-enabled)]
text-[var(--theme-ref-text-default)]

// ❌ WRONG
bg-[var(--global-yds-green-70)]
```

#### 2. ✅ Explicit Font Family
```tsx
// ✅ CORRECT
<span className="font-['Open_Sans'] text-[14px]">

// ❌ WRONG
<span className="text-sm">
```

#### 3. ✅ Use Pixel Values for Typography
```tsx
// ✅ CORRECT
text-[14px]
text-[20px]

// ❌ WRONG
text-sm
text-lg
```

#### 4. ✅ Component-Specific Scoping
```tsx
// If building a BUTTON, use button tokens:
bg-[var(--theme-button-confirmatory-primary-surface-enabled)]

// If building generic UI, use ref tokens:
bg-[var(--theme-ref-fill-primary-enabled)]
```

#### 5. ✅ State Management
```tsx
// Always define all interactive states
className="
  bg-[var(--theme-ref-fill-default-enabled)]
  hover:bg-[var(--theme-ref-fill-default-hover)]
  focus:border-[var(--theme-ref-border-focused)]
  disabled:bg-[var(--theme-ref-fill-default-muted)]
  disabled:text-[var(--theme-ref-text-disabled)]
"
```

### Accessibility Rules

#### 1. Focus States
All interactive elements MUST have visible focus states:
```tsx
focus:border-[var(--theme-ref-border-focused)]
focus:ring-[3px]
focus:ring-[var(--theme-ref-border-focused)]/20
focus:outline-none
```

#### 2. ARIA Labels
All inputs and buttons must have proper labels:
```tsx
<label htmlFor="input-id" className="...">
  Label Text
</label>
<input id="input-id" aria-label="Descriptive label" />

<button aria-label="Close dialog">
  <XIcon />
</button>
```

#### 3. Disabled States
All disabled states must be visually distinct:
```tsx
disabled:opacity-50
disabled:cursor-not-allowed
disabled:bg-[var(--theme-ref-fill-default-muted)]
```

---

## Code Examples

### Complete Button Example
```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "default" | "tertiary";
  size?: "small" | "large";
  icon?: React.ReactNode;
}

const Button = ({
  children,
  variant = "default",
  size = "small",
  icon,
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center font-['Open_Sans'] rounded-[var(--radius-button)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const sizeStyles = {
    small: "h-[var(--dimension-small)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]",
    large: "h-[var(--dimension-large)] px-[var(--padding-lg)] gap-[var(--padding-sm)] text-[14px]",
  };

  const variantStyles = {
    primary:
      "bg-[var(--theme-button-confirmatory-primary-surface-enabled)] hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)] text-[var(--theme-button-confirmatory-primary-text-default)] border border-[var(--theme-button-confirmatory-primary-border-enabled)] font-normal shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]",
    secondary:
      "bg-transparent hover:bg-[var(--theme-ref-fill-default-hover)] text-[var(--theme-ref-text-emphasis)] border-2 border-[var(--theme-ref-border-primary-enabled)] font-bold shadow-sm",
    tertiary:
      "bg-transparent text-[var(--theme-ref-text-emphasis)] shadow-none hover:underline px-0 border-none font-bold",
    default:
      "bg-[var(--theme-ref-fill-default-enabled)] hover:bg-[var(--theme-ref-fill-default-hover)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-default-enabled)] font-bold shadow-sm",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
```

### Complete Input Example
```tsx
interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const InputField = ({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: InputFieldProps) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex flex-col gap-[var(--gap-sm)] w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-[13px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]"
        >
          {label}
        </label>
      )}
      
      <input
        id={inputId}
        className={`
          w-full
          h-[var(--dimension-small)]
          px-[var(--padding-md)]
          text-[14px]
          font-['Open_Sans']
          bg-[var(--theme-ref-fill-default-enabled)]
          text-[var(--theme-ref-text-default)]
          border border-[var(--theme-ref-border-moderate)]
          hover:border-[var(--theme-ref-border-default-hover)]
          focus:border-[var(--theme-ref-border-focused)]
          focus:ring-[3px]
          focus:ring-[var(--theme-ref-border-focused)]/20
          rounded-[var(--radius-input)]
          outline-none
          transition-all
          placeholder:text-[var(--theme-ref-text-secondary)]
          disabled:opacity-50
          disabled:cursor-not-allowed
          ${error ? 'border-[var(--theme-ref-border-destructive)]' : ''}
          ${className}
        `}
        {...props}
      />
      
      {(error || helperText) && (
        <span className={`
          text-[12px]
          font-['Open_Sans']
          ${error 
            ? 'text-[var(--theme-button-destructive-primary-surface-enabled)]' 
            : 'text-[var(--theme-ref-text-secondary)]'
          }
        `}>
          {error || helperText}
        </span>
      )}
    </div>
  );
};
```

### Complete Card Example
```tsx
interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card = ({ title, children, className = "", onClick }: CardProps) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[var(--theme-ref-fill-default-enabled)]
        border border-[var(--theme-ref-border-moderate)]
        rounded-[var(--radius-card)]
        p-[var(--padding-xl)]
        shadow-elevation-sm
        hover:shadow-elevation-md
        transition-all
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {title && (
        <h3 className="
          text-[16px]
          font-['Open_Sans']
          font-bold
          text-[var(--theme-ref-text-default)]
          mb-[var(--padding-sm)]
        ">
          {title}
        </h3>
      )}
      
      <div className="
        text-[14px]
        font-['Open_Sans']
        text-[var(--theme-ref-text-secondary)]
      ">
        {children}
      </div>
    </div>
  );
};
```

---

## Quick Reference Cheat Sheet

### Common Patterns

#### Text
```tsx
{/* Default body text */}
<p className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]">

{/* Secondary text */}
<span className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]">

{/* Heading */}
<h2 className="text-[20px] font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]">

{/* Link */}
<a className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-link)] hover:text-[var(--theme-ref-text-link-hover)]">
```

#### Backgrounds
```tsx
{/* White background */}
bg-[var(--theme-ref-fill-default-enabled)]

{/* Light grey background */}
bg-[var(--theme-ref-fill-default-muted)]

{/* Hover background */}
hover:bg-[var(--theme-ref-fill-default-hover)]

{/* Primary green background */}
bg-[var(--theme-ref-fill-primary-enabled)]

{/* Brand blue background */}
bg-[var(--theme-ref-fill-brand-primary)]
```

#### Borders
```tsx
{/* Default border */}
border border-[var(--theme-ref-border-moderate)]

{/* Hover border */}
hover:border-[var(--theme-ref-border-default-hover)]

{/* Focus ring */}
focus:border-[var(--theme-ref-border-focused)]
focus:ring-[3px]
focus:ring-[var(--theme-ref-border-focused)]/20
```

#### Spacing
```tsx
{/* Padding */}
p-[var(--padding-lg)]      // 16px all sides
px-[var(--padding-xl)]     // 24px horizontal
py-[var(--padding-md)]     // 12px vertical

{/* Gap */}
gap-[var(--gap-sm)]        // 8px
gap-[var(--gap-lg)]        // 16px
```

---

## Validation Checklist

Before committing code, verify:

- [ ] No hardcoded hex colors (`#ffffff`, `rgb()`, etc.)
- [ ] No Tailwind typography classes (`text-sm`, `text-lg`, etc.)
- [ ] All text has explicit `font-['Open_Sans']`
- [ ] All sizes use explicit pixel values (`text-[14px]`)
- [ ] All spacing uses CSS variables (`p-[var(--padding-lg)]`)
- [ ] Only semantic tokens used (no `--global-*` tokens)
- [ ] All interactive elements have focus states
- [ ] All inputs have proper labels and ARIA
- [ ] All buttons use correct size and variant
- [ ] All disabled states are properly styled

---

## Error Patterns to Avoid

### ❌ Common Mistakes

```tsx
// ❌ WRONG: Hardcoded color
<div className="bg-[#116fae]">

// ❌ WRONG: Tailwind size class
<p className="text-lg">

// ❌ WRONG: Missing font family
<span className="font-bold">

// ❌ WRONG: Using primitive tokens
<div className="bg-[var(--global-yds-green-70)]">

// ❌ WRONG: Hardcoded padding
<div className="p-4">

// ❌ WRONG: No focus state
<button className="bg-blue-500">
```

### ✅ Correct Patterns

```tsx
// ✅ CORRECT: CSS variable
<div className="bg-[var(--theme-ref-fill-brand-primary)]">

// ✅ CORRECT: Pixel value
<p className="text-[20px] font-['Open_Sans']">

// ✅ CORRECT: Explicit font family
<span className="font-['Open_Sans'] font-bold">

// ✅ CORRECT: Semantic token
<div className="bg-[var(--theme-ref-fill-primary-enabled)]">

// ✅ CORRECT: CSS variable spacing
<div className="p-[var(--padding-lg)]">

// ✅ CORRECT: Focus state included
<button className="
  bg-[var(--theme-ref-fill-primary-enabled)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
">
```

---

## Conclusion

This document contains the complete guidelines for implementing the Youforce Design System. All future code generation must strictly adhere to these rules to ensure consistency, maintainability, and compliance with the design system.

**Key Takeaways:**
1. Always use CSS variables, never hardcoded values
2. Use semantic tokens, never primitive tokens
3. Explicit typography with font-family and pixel sizes
4. Complete state coverage (hover, focus, disabled)
5. Proper accessibility with ARIA labels and focus states

---

**Last Updated:** March 31, 2026  
**Version:** 1.0  
**Status:** Production Ready ✅
