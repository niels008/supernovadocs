# 01 - CORE RULES (READ FIRST)
**Mandatory Rules for AI Code Generation - Youforce Design System**

---

## 🚨 CRITICAL: These Rules Are Non-Negotiable

Every line of generated code MUST follow these rules. No exceptions.

---

## Rule #1: NO Hardcoded Values

### ❌ NEVER Use:
```tsx
// Hardcoded hex colors
bg-[#116fae]
bg-[#ffffff]
text-[#252626]
border-[#dadada]

// Hardcoded RGB/RGBA
bg-[rgb(17,111,174)]
bg-[rgba(255,255,255,0.5)]

// Named colors
bg-white
text-black
border-gray-300
```

### ✅ ALWAYS Use:
```tsx
// CSS variables for colors
bg-[var(--theme-ref-fill-brand-primary)]
bg-[var(--theme-ref-fill-default-enabled)]
text-[var(--theme-ref-text-default)]
border-[var(--theme-ref-border-moderate)]
```

---

## Rule #2: NO Tailwind Typography Classes

### ❌ NEVER Use:
```tsx
text-sm      // 14px
text-base    // 16px
text-lg      // 18px
text-xl      // 20px
text-2xl     // 24px
text-3xl     // 30px
```

### ✅ ALWAYS Use:
```tsx
text-[12px]   // Small labels
text-[14px]   // Body text (MOST COMMON)
text-[16px]   // Emphasized text
text-[20px]   // Small headings
text-[23px]   // Medium headings
text-[29px]   // Large headings
```

---

## Rule #3: ALWAYS Declare Font-Family

### ❌ NEVER Use:
```tsx
<h1 className="text-[20px] font-bold">Title</h1>
<p className="font-semibold">Text</p>
<span className="text-[14px]">Label</span>
```

### ✅ ALWAYS Use:
```tsx
<h1 className="text-[20px] font-['Open_Sans'] font-bold">Title</h1>
<p className="font-['Open_Sans'] font-semibold">Text</p>
<span className="text-[14px] font-['Open_Sans']">Label</span>
```

**Fonts Available:**
- `font-['Open_Sans']` - Use for 95% of all text
- `font-['Ubuntu']` - Use only for special headings

---

## Rule #4: ONLY Semantic Tokens

### ❌ NEVER Use (Primitive Tokens):
```tsx
bg-[var(--global-yds-green-70)]
bg-[var(--global-core-yds-blue-50)]
text-[var(--global-yds-red-60)]
border-[var(--global-team-purple-40)]
```

### ✅ ALWAYS Use (Semantic Tokens):
```tsx
bg-[var(--theme-ref-fill-primary-enabled)]
bg-[var(--theme-ref-fill-brand-primary)]
text-[var(--theme-ref-text-default)]
border-[var(--theme-ref-border-moderate)]
```

**Rule:** If the token starts with `--global-`, DON'T USE IT.

---

## Rule #5: NO Hardcoded Spacing

### ❌ NEVER Use:
```tsx
p-4          // 16px
px-6         // 24px horizontal
gap-4        // 16px gap
space-y-4    // 16px vertical space
m-8          // 32px margin
```

### ✅ ALWAYS Use:
```tsx
p-[var(--padding-lg)]             // 16px
px-[var(--padding-xl)]            // 24px horizontal
gap-[var(--gap-lg)]               // 16px gap
space-y-[var(--gap-lg)]           // 16px vertical space
m-[var(--padding-2xl)]            // 32px margin
```

---

## Rule #6: NO Tailwind Border Radius

### ❌ NEVER Use:
```tsx
rounded-sm    // 2px
rounded       // 4px
rounded-md    // 6px
rounded-lg    // 8px
rounded-xl    // 12px
rounded-2xl   // 16px
```

### ✅ ALWAYS Use:
```tsx
rounded-[var(--radius-button)]    // 8px - Buttons
rounded-[var(--radius-input)]     // 8px - Inputs
rounded-[var(--radius-card)]      // 12px - Cards
rounded-[var(--radius-modal)]     // 16px - Modals
```

---

## Rule #7: ALWAYS Include Focus States

### ❌ NEVER Use:
```tsx
<button className="bg-blue-500 text-white">
  Click Me
</button>

<input className="border border-gray-300" />
```

### ✅ ALWAYS Use:
```tsx
<button className="
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  text-[var(--theme-button-confirmatory-primary-text-default)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  focus:outline-none
">
  Click Me
</button>

<input className="
  border border-[var(--theme-ref-border-moderate)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  focus:outline-none
" />
```

**Focus State Requirements:**
1. Blue border: `focus:border-[var(--theme-ref-border-focused)]`
2. Ring width: `focus:ring-[3px]`
3. Ring color: `focus:ring-[var(--theme-ref-border-focused)]/20`
4. Remove default: `focus:outline-none`

---

## Rule #8: ALWAYS Include All Interactive States

### Required States for Buttons:
```tsx
<button className="
  {/* Default */}
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  
  {/* Hover */}
  hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)]
  
  {/* Focus */}
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  
  {/* Active/Pressed */}
  active:bg-[var(--theme-button-confirmatory-primary-surface-pressed)]
  active:scale-95
  
  {/* Disabled */}
  disabled:opacity-50
  disabled:cursor-not-allowed
">
```

### Required States for Inputs:
```tsx
<input className="
  {/* Default */}
  border-[var(--theme-ref-border-moderate)]
  
  {/* Hover */}
  hover:border-[var(--theme-ref-border-default-hover)]
  
  {/* Focus */}
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  
  {/* Disabled */}
  disabled:opacity-50
  disabled:cursor-not-allowed
  disabled:bg-[var(--theme-ref-fill-default-muted)]
">
```

---

## Rule #9: Button Defaults

### Default Button Specifications:
```tsx
// Unless specified otherwise, buttons MUST be:
size="small"                              // 32px height
h-[var(--dimension-small)]                // 32px
text-[14px]                               // Font size
font-['Open_Sans']                        // Font family
font-normal                               // Font weight (primary)
font-bold                                 // Font weight (secondary/tertiary)
px-[var(--padding-lg)]                    // 16px horizontal padding
gap-[var(--padding-sm)]                   // 8px gap for icon+text
rounded-[var(--radius-button)]            // 8px border radius
```

**Button Sizes:**
- `small`: 32px height (DEFAULT)
- `large`: 48px height (only when explicitly requested)

---

## Rule #10: Accessibility Requirements

### Required for All Inputs:
```tsx
<label 
  htmlFor="input-id" 
  className="text-[13px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]"
>
  Label Text
</label>
<input 
  id="input-id"
  aria-label="Descriptive label for screen readers"
  aria-invalid={hasError}
  aria-describedby={hasError ? "error-id" : undefined}
/>
{hasError && (
  <span id="error-id" className="text-[12px] font-['Open_Sans'] text-[var(--theme-button-destructive-primary-surface-enabled)]">
    Error message
  </span>
)}
```

### Required for Icon-Only Buttons:
```tsx
<button aria-label="Close dialog">
  <XIcon />
</button>
```

### Required for Disabled States:
```tsx
<button 
  disabled 
  aria-disabled="true"
  className="disabled:opacity-50 disabled:cursor-not-allowed"
>
```

---

## Token Categories

### Text Colors (10 tokens):
```css
--theme-ref-text-default              /* Primary text */
--theme-ref-text-inverse              /* White text */
--theme-ref-text-secondary            /* Muted text */
--theme-ref-text-emphasis             /* Green emphasized */
--theme-ref-text-links                /* Link text */
--theme-ref-text-disabled             /* Disabled text */
--theme-ref-text-brand-primary        /* Brand blue text */
--theme-ref-text-warning-strong       /* Warning text */
--theme-ref-text-link                 /* Link default */
--theme-ref-text-link-hover           /* Link hover */
```

### Fill/Background Colors (10 tokens):
```css
--theme-ref-fill-default-enabled      /* White */
--theme-ref-fill-default-muted        /* Light grey */
--theme-ref-fill-default-hover        /* Hover grey */
--theme-ref-fill-primary-enabled      /* Green */
--theme-ref-fill-primary-hover        /* Green hover */
--theme-ref-fill-brand-primary        /* Brand blue */
--theme-ref-fill-brand-secondary      /* Brand blue dark */
--theme-ref-fill-warning-strong       /* Warning orange */
--theme-ref-fill-warning-moderate     /* Warning orange light */
--theme-ref-fill-overlay              /* Modal overlay */
```

### Border Colors (7 tokens):
```css
--theme-ref-border-default-enabled    /* Default border */
--theme-ref-border-default-hover      /* Hover border */
--theme-ref-border-moderate           /* Standard border */
--theme-ref-border-strong             /* Strong border */
--theme-ref-border-focused            /* Focus ring */
--theme-ref-border-weak               /* Weak border */
--theme-ref-border-primary-enabled    /* Green border */
```

### Spacing Tokens (11 tokens):
```css
--padding-xs        /* 4px */
--padding-sm        /* 8px */
--padding-md        /* 12px */
--padding-lg        /* 16px */  ← MOST COMMON
--padding-xl        /* 24px */
--padding-2xl       /* 32px */
--padding-3xl       /* 48px */

--gap-xs            /* 4px */
--gap-sm            /* 8px */
--gap-md            /* 12px */  ← MOST COMMON
--gap-lg            /* 16px */
--gap-xl            /* 24px */
```

### Sizing Tokens (3 tokens):
```css
--dimension-small   /* 32px */  ← DEFAULT for buttons/inputs
--dimension-medium  /* 40px */
--dimension-large   /* 48px */
```

### Radius Tokens (4 tokens):
```css
--radius-button     /* 8px */   ← For buttons
--radius-card       /* 12px */  ← For cards
--radius-input      /* 8px */   ← For inputs
--radius-modal      /* 16px */  ← For modals
```

---

## Validation Checklist

Before outputting ANY code, verify:

- [ ] No `#` hex colors anywhere
- [ ] No `rgb()` or `rgba()` colors
- [ ] No `text-sm`, `text-lg`, or similar Tailwind classes
- [ ] Every text element has `font-['Open_Sans']` or `font-['Ubuntu']`
- [ ] All colors use `var(--theme-*)`
- [ ] All spacing uses `var(--padding-*)` or `var(--gap-*)`
- [ ] All radius uses `var(--radius-*)`
- [ ] No `--global-*` tokens used
- [ ] All buttons have focus, hover, active, disabled states
- [ ] All inputs have focus, hover, disabled states
- [ ] All interactive elements have ARIA labels
- [ ] All inputs have associated labels
- [ ] Button default size is `small` unless specified

---

## Component-Specific Token Usage

### For Buttons:
```tsx
// Primary Button - use button tokens
bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)]
text-[var(--theme-button-confirmatory-primary-text-default)]
border-[var(--theme-button-confirmatory-primary-border-enabled)]

// Secondary/Tertiary - use ref tokens
bg-transparent
hover:bg-[var(--theme-ref-fill-default-hover)]
text-[var(--theme-ref-text-emphasis)]
border-[var(--theme-ref-border-primary-enabled)]
```

### For Generic UI:
```tsx
// Backgrounds
bg-[var(--theme-ref-fill-default-enabled)]    // White
bg-[var(--theme-ref-fill-default-muted)]      // Light grey

// Text
text-[var(--theme-ref-text-default)]          // Primary text
text-[var(--theme-ref-text-secondary)]        // Muted text

// Borders
border-[var(--theme-ref-border-moderate)]     // Standard border
```

---

## Common Mistakes Reference

### Mistake #1: Using Tailwind Typography
```tsx
// ❌ WRONG
<p className="text-lg font-bold">

// ✅ CORRECT
<p className="text-[20px] font-['Open_Sans'] font-bold">
```

### Mistake #2: Missing Font Family
```tsx
// ❌ WRONG
<span className="text-[14px]">Text</span>

// ✅ CORRECT
<span className="text-[14px] font-['Open_Sans']">Text</span>
```

### Mistake #3: Hardcoded Colors
```tsx
// ❌ WRONG
<div className="bg-[#116fae] text-white">

// ✅ CORRECT
<div className="bg-[var(--theme-ref-fill-brand-primary)] text-[var(--theme-ref-text-inverse)]">
```

### Mistake #4: Missing Focus State
```tsx
// ❌ WRONG
<button className="bg-green-600">

// ✅ CORRECT
<button className="
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  focus:outline-none
">
```

### Mistake #5: Hardcoded Spacing
```tsx
// ❌ WRONG
<div className="p-4 gap-4">

// ✅ CORRECT
<div className="p-[var(--padding-lg)] gap-[var(--gap-lg)]">
```

### Mistake #6: Using Primitive Tokens
```tsx
// ❌ WRONG
<div className="bg-[var(--global-yds-green-70)]">

// ✅ CORRECT
<div className="bg-[var(--theme-ref-fill-primary-enabled)]">
```

---

## Standard Component Structure

### Every Component Must Have:

```tsx
interface ComponentProps {
  // Props definition
}

export const Component = ({ ...props }: ComponentProps) => {
  return (
    <element className="
      {/* Layout */}
      flex items-center justify-between
      
      {/* Sizing */}
      h-[var(--dimension-small)]
      w-full
      
      {/* Spacing */}
      p-[var(--padding-lg)]
      gap-[var(--gap-md)]
      
      {/* Typography */}
      text-[14px]
      font-['Open_Sans']
      
      {/* Colors - Default */}
      bg-[var(--theme-ref-fill-default-enabled)]
      text-[var(--theme-ref-text-default)]
      border border-[var(--theme-ref-border-moderate)]
      
      {/* Colors - Hover */}
      hover:bg-[var(--theme-ref-fill-default-hover)]
      hover:border-[var(--theme-ref-border-default-hover)]
      
      {/* Colors - Focus */}
      focus:border-[var(--theme-ref-border-focused)]
      focus:ring-[3px]
      focus:ring-[var(--theme-ref-border-focused)]/20
      focus:outline-none
      
      {/* Colors - Disabled */}
      disabled:opacity-50
      disabled:cursor-not-allowed
      
      {/* Border Radius */}
      rounded-[var(--radius-button)]
      
      {/* Transitions */}
      transition-all
      duration-200
      
      {/* Cursor */}
      cursor-pointer
    ">
      {/* Content */}
    </element>
  );
};
```

---

## Final Checklist

✅ Read and understand all 10 core rules  
✅ Bookmark this document for reference  
✅ Never use hardcoded values  
✅ Always use semantic tokens  
✅ Always declare font-family  
✅ Always include focus states  
✅ Always validate before output  

---

**These rules are mandatory. Following them ensures 100% YDS compliance.**

**Next:** See component-specific files in `/components/` folder for detailed specifications.
