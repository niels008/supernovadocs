# Youforce Design System (YDS) - Quick Reference Guide

## 🎨 Core Principles

1. **Always use semantic tokens** - Never use Global/Core primitive colors directly
2. **Font families only** - Open Sans and Ubuntu (never use system fonts)
3. **CSS Variables first** - Always use `var(--token-name)` instead of hardcoded values
4. **Accessibility by default** - WCAG 2.2 compliant, European Accessibility Act ready

---

## 🎯 Token Usage Rules

### ✅ CORRECT - Use Semantic Tokens
```css
/* Theme tokens for backgrounds */
background: var(--theme-ref-fill-primary-enabled);

/* Theme tokens for text */
color: var(--theme-ref-text-default);

/* Theme tokens for borders */
border: 1px solid var(--theme-ref-border-moderate);
```

### ❌ INCORRECT - Don't Use Primitives
```css
/* Never use Global/Core tokens directly */
background: var(--global-yds-green-70); /* ❌ WRONG */
color: #2d7048; /* ❌ WRONG */
```

---

## 🎨 Color Token Structure

### Token Hierarchy
```
$.Themes.Light.ref.[category].[variant].[state]
```

### Categories
- `fill` - Background colors
- `text` - Text colors
- `border` - Border colors

### Common Fill Tokens
```css
--theme-ref-fill-default-enabled      /* White backgrounds */
--theme-ref-fill-default-muted        /* Light grey backgrounds */
--theme-ref-fill-default-hover        /* Hover state backgrounds */
--theme-ref-fill-primary-enabled      /* Primary brand color fills */
--theme-ref-fill-success-weak         /* Success state backgrounds */
--theme-ref-fill-error-weak           /* Error state backgrounds */
--theme-ref-fill-info-weak            /* Info state backgrounds */
```

### Common Text Tokens
```css
--theme-ref-text-default              /* Primary text color */
--theme-ref-text-secondary            /* Secondary/muted text */
--theme-ref-text-inverse              /* Text on dark backgrounds */
--theme-ref-text-emphasis             /* Emphasized text */
--theme-ref-text-disabled             /* Disabled text */
--theme-ref-text-error-moderate       /* Error messages */
--theme-ref-text-success-moderate     /* Success messages */
```

### Common Border Tokens
```css
--theme-ref-border-moderate           /* Default borders */
--theme-ref-border-default-enabled    /* Standard input borders */
--theme-ref-border-default-hover      /* Hover state borders */
--theme-ref-border-focused            /* Focus ring color */
--theme-ref-border-error-moderate     /* Error borders */
--theme-ref-border-success-moderate   /* Success borders */
```

---

## 🔤 Typography

### Font Families (STRICT COMPLIANCE)
```css
/* Primary - for most UI elements */
font-family: 'Open Sans', sans-serif;

/* Secondary - for special headings */
font-family: 'Ubuntu', sans-serif;

/* Tertiary - for numerical data ONLY */
font-family: 'Inter', sans-serif;
```

### Font Sizes (Use pixel values, NOT Tailwind classes)
```css
/* Headings */
font-size: 29px;  /* heading-xl */
font-size: 23px;  /* heading-lg */
font-size: 15px;  /* heading-md */
font-size: 14px;  /* heading-sm */

/* Body */
font-size: 14px;  /* body-sm (most common) */
font-size: 13px;  /* body-xs */
font-size: 12px;  /* labels, helper text */
```

### Font Weights
```css
font-weight: 400;  /* Regular/Normal */
font-weight: 500;  /* Medium */
font-weight: 700;  /* Bold */
```

### ❌ DON'T Use Tailwind Typography Classes
```tsx
{/* ❌ WRONG */}
<h1 className="text-2xl font-bold">Title</h1>

{/* ✅ CORRECT */}
<h1 className="text-[23px] font-['Open_Sans'] font-medium">Title</h1>
```

---

## 📐 Spacing

### Spacing Tokens
```css
--padding-sm     /* Small spacing */
--padding-md     /* Medium spacing */
--padding-lg     /* Large spacing */
--padding-xl     /* Extra large spacing */

--margin-sm      /* Small margin */
--margin-md      /* Medium margin */
--margin-lg      /* Large margin */
```

### Common Spacing Values
- Small: 8px
- Medium: 16px
- Large: 24px
- Extra Large: 32px

---

## 🔘 Buttons

### Button Sizes (All buttons should use small by default)
```tsx
size="small"   /* Height: var(--dimension-small) - 32px */
size="large"   /* Height: var(--dimension-large) - 40px */
```

### Button Variants
```tsx
variant="primary"     /* Confirmatory primary actions */
variant="secondary"   /* Alternative actions */
variant="default"     /* Standard/neutral actions */
variant="tertiary"    /* Text-only buttons */
```

### Button Implementation
```tsx
<Button
  variant="primary"
  size="small"
  className="bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
             text-[var(--theme-button-confirmatory-primary-text-default)]
             border border-[var(--theme-button-confirmatory-primary-border-enabled)]
             rounded-[var(--radius-button)]
             h-[var(--dimension-small)]
             px-[var(--padding-lg)]
             font-['Open_Sans']
             text-[14px]"
>
  Action
</Button>
```

---

## 📏 Border Radius

```css
--radius-button    /* Button corners */
--radius-card      /* Card corners */
--radius-input     /* Input field corners */
--radius-modal     /* Modal corners */
```

Common values:
- Buttons: 4px
- Cards: 8-12px
- Inputs: 6-8px

---

## 🎭 Component States

### Interactive States (Buttons, Inputs, Cards)
```css
/* Default */
.element {
  background: var(--theme-ref-fill-default-enabled);
}

/* Hover */
.element:hover {
  background: var(--theme-ref-fill-default-hover);
}

/* Focus */
.element:focus {
  outline: none;
  ring: 2px;
  ring-color: var(--theme-ref-border-focused);
}

/* Pressed/Active */
.element:active {
  background: var(--theme-ref-fill-default-pressed);
}

/* Disabled */
.element:disabled {
  background: var(--theme-ref-fill-default-muted);
  color: var(--theme-ref-text-disabled);
  cursor: not-allowed;
}
```

---

## 📦 Common Component Patterns

### Modal
```tsx
<Dialog>
  <DialogContent className="!max-w-[600px] p-0 overflow-hidden 
                           border border-[var(--theme-ref-border-moderate)] 
                           rounded-2xl 
                           bg-[var(--theme-ref-fill-default-enabled)] 
                           shadow-xl">
    <DialogHeader className="px-8 pt-8 pb-6 border-b border-[var(--theme-ref-border-moderate)]">
      <DialogTitle className="text-lg font-['Open_Sans'] font-semibold 
                              text-[var(--theme-ref-text-default)]">
        Title
      </DialogTitle>
    </DialogHeader>
    
    <div className="px-8 py-6">
      {/* Content */}
    </div>
    
    <div className="px-8 pb-8 flex justify-end gap-3">
      <Button variant="default" size="small">Cancel</Button>
      <Button variant="primary" size="small">Confirm</Button>
    </div>
  </DialogContent>
</Dialog>
```

### Card
```tsx
<div className="bg-[var(--theme-ref-fill-default-enabled)] 
                rounded-[var(--radius-card)] 
                shadow-elevation-sm 
                border border-[var(--theme-ref-border-moderate)] 
                p-6">
  <h3 className="text-[15px] font-['Open_Sans'] font-medium 
                 text-[var(--theme-ref-text-default)]">
    Card Title
  </h3>
  <p className="text-[14px] font-['Open_Sans'] 
                text-[var(--theme-ref-text-secondary)] mt-2">
    Card content
  </p>
</div>
```

### Input Field
```tsx
<div className="space-y-2">
  <label className="text-[12px] font-bold font-['Open_Sans'] 
                    text-[var(--theme-ref-text-secondary)]">
    Label
  </label>
  <input
    type="text"
    className="w-full h-12 px-4 
               bg-[var(--theme-ref-fill-default-enabled)] 
               border border-[var(--theme-ref-border-moderate)] 
               rounded-lg 
               text-[14px] font-['Open_Sans'] 
               text-[var(--theme-ref-text-default)]
               outline-none 
               focus:ring-2 focus:ring-[var(--theme-ref-border-focused)]"
  />
</div>
```

---

## ♿ Accessibility Checklist

### For All Components
- [ ] Proper semantic HTML
- [ ] Keyboard navigation support
- [ ] Focus indicators visible
- [ ] ARIA labels where needed
- [ ] Color contrast meets WCAG AA (4.5:1 for text)
- [ ] Screen reader tested

### For Forms
- [ ] Labels associated with inputs (`htmlFor` / `id`)
- [ ] Required fields marked (visually and with `aria-required`)
- [ ] Error messages linked with `aria-describedby`
- [ ] Error states indicated with `aria-invalid`

### For Modals
- [ ] `role="dialog"` and `aria-modal="true"`
- [ ] `aria-labelledby` pointing to title
- [ ] Focus trapped within modal
- [ ] Focus returns to trigger on close
- [ ] Esc key closes modal

### For Buttons
- [ ] Descriptive text (not just "Click here")
- [ ] Disabled state communicated
- [ ] Loading state communicated
- [ ] Icon-only buttons have `aria-label`

---

## 🚫 Common Mistakes to Avoid

### ❌ Using Primitive Colors
```css
/* DON'T */
background: #2d7048;
background: var(--global-yds-green-70);
```

### ❌ Using Tailwind Font Classes
```tsx
{/* DON'T */}
<p className="text-xl font-bold">Text</p>
```

### ❌ Hardcoded Sizes
```tsx
{/* DON'T */}
<button className="h-8 px-4">Button</button>
```

### ❌ System Fonts
```css
/* DON'T */
font-family: Arial, sans-serif;
font-family: system-ui;
```

### ❌ Placeholder as Label
```tsx
{/* DON'T */}
<input placeholder="Enter your name" />

{/* DO */}
<label htmlFor="name">Name</label>
<input id="name" placeholder="e.g., John Doe" />
```

---

## ✅ Checklist for New Components

1. [ ] Uses only Open Sans or Ubuntu font families
2. [ ] Uses semantic CSS variables (--theme-ref-*)
3. [ ] No hardcoded colors or sizes
4. [ ] Proper font sizes (14px for body text)
5. [ ] All interactive states defined (hover, focus, disabled)
6. [ ] Accessibility requirements met
7. [ ] Responsive design considered
8. [ ] Consistent spacing using design tokens
9. [ ] Proper border radius from design system
10. [ ] Button sizes set to "small" by default

---

## 📚 Quick Links

### Documentation Structure
```
/docs
├── README.md                          # Documentation index
├── youforce-design-system.md          # Overview and principles
├── foundations/
│   └── typography-guidelines.md       # Font families, sizes, weights
├── components/
│   ├── buttons/
│   │   └── standard-button-specification.md
│   ├── modals/
│   │   └── modal-guidelines.md
│   └── form-inputs/
│       └── text-field-guidelines.md
```

### External Resources
- [Supernova Docs Repository](https://github.com/niels008/supernovadocs)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.2 Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)

---

## 🎯 Most Important Rules

1. **NEVER use primitive/global color tokens** - Always use theme tokens
2. **ONLY use Open Sans and Ubuntu** - No other fonts allowed
3. **Button size="small" by default** - Consistency across the app
4. **NO Tailwind typography classes** - Use explicit font-size in pixels
5. **Always associate labels with inputs** - Use htmlFor and id
6. **CSS variables for everything** - No hardcoded values

---

*This documentation is sourced from the Youforce Design System. For updates and detailed specifications, refer to the full documentation in the `/docs` folder or visit the [GitHub repository](https://github.com/niels008/supernovadocs).*
