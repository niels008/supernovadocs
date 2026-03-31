# YDS Quick Reference - Essential Rules
**One-Page Cheat Sheet for AI Code Generation**

---

## 🚫 NEVER Use

```tsx
// ❌ Hardcoded colors
bg-[#116fae]
text-[#252626]

// ❌ Tailwind typography
text-sm, text-lg, text-xl, text-2xl

// ❌ Missing font-family
<span className="font-bold">

// ❌ Primitive tokens
bg-[var(--global-yds-green-70)]

// ❌ Hardcoded spacing
p-4, px-6, gap-4

// ❌ Tailwind radius
rounded-sm, rounded-lg
```

---

## ✅ ALWAYS Use

```tsx
// ✅ CSS variables for colors
bg-[var(--theme-ref-fill-brand-primary)]
text-[var(--theme-ref-text-default)]

// ✅ Pixel values for typography
text-[14px], text-[20px]

// ✅ Explicit font-family
<span className="font-['Open_Sans'] font-bold">

// ✅ Semantic tokens
bg-[var(--theme-ref-fill-primary-enabled)]

// ✅ CSS variables for spacing
p-[var(--padding-lg)]
gap-[var(--gap-md)]

// ✅ CSS variables for radius
rounded-[var(--radius-button)]
```

---

## 📖 Essential Tokens

### Colors
```css
/* Text */
--theme-ref-text-default          /* Black */
--theme-ref-text-secondary        /* Grey */
--theme-ref-text-emphasis         /* Green */
--theme-ref-text-brand-primary    /* Blue */
--theme-ref-text-link             /* Link blue */

/* Backgrounds */
--theme-ref-fill-default-enabled  /* White */
--theme-ref-fill-default-muted    /* Light grey */
--theme-ref-fill-brand-primary    /* Brand blue */
--theme-ref-fill-primary-enabled  /* Green */

/* Borders */
--theme-ref-border-moderate       /* Standard border */
--theme-ref-border-focused        /* Focus ring */
```

### Spacing
```css
--padding-sm   /* 8px */
--padding-md   /* 12px */
--padding-lg   /* 16px */
--padding-xl   /* 24px */

--gap-sm       /* 8px */
--gap-md       /* 12px */
--gap-lg       /* 16px */
```

### Typography
```css
text-[12px]   /* Small labels */
text-[14px]   /* Body text */
text-[16px]   /* Emphasized text */
text-[20px]   /* Headings */

font-['Open_Sans']   /* Always use */
```

### Sizing
```css
--dimension-small    /* 32px - Button/input height */
--radius-button      /* 8px - Button radius */
--radius-card        /* 12px - Card radius */
```

---

## 🎯 Component Templates

### Button
```tsx
<button className="
  inline-flex items-center justify-center
  h-[var(--dimension-small)]
  px-[var(--padding-lg)]
  gap-[var(--padding-sm)]
  text-[14px]
  font-['Open_Sans']
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  text-[var(--theme-button-confirmatory-primary-text-default)]
  border border-[var(--theme-button-confirmatory-primary-border-enabled)]
  rounded-[var(--radius-button)]
  hover:bg-[var(--theme-button-confirmatory-primary-surface-hover)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  transition-all
  cursor-pointer
">
  Button Text
</button>
```

### Input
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
  rounded-[var(--radius-input)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
  focus:ring-[var(--theme-ref-border-focused)]/20
  outline-none
  transition-all
" />
```

### Text
```tsx
{/* Body text */}
<p className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]">

{/* Heading */}
<h2 className="text-[20px] font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]">

{/* Secondary text */}
<span className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]">
```

### Card
```tsx
<div className="
  bg-[var(--theme-ref-fill-default-enabled)]
  border border-[var(--theme-ref-border-moderate)]
  rounded-[var(--radius-card)]
  p-[var(--padding-xl)]
  shadow-elevation-sm
">
  Content
</div>
```

---

## ✅ Validation Rules

Before committing:
1. No `#` colors - use `var(--theme-*)`
2. No `text-sm/lg/xl` - use `text-[14px]`
3. All text has `font-['Open_Sans']`
4. No `p-4` - use `p-[var(--padding-lg)]`
5. No `--global-*` tokens
6. All interactive elements have `:focus` states

---

## 🔗 Full Documentation
See `/docs/YDS_COMPLETE_GUIDELINES_EXPORT.md` for complete reference.
