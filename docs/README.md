# Youforce Design System Documentation

Welcome to the Youforce Design System (YDS) documentation for your Talent Matrix Application! This documentation has been sourced from the official [Youforce Design System repository](https://github.com/niels008/supernovadocs).

---

## 🚀 Quick Start

### New to YDS?
1. **[START HERE: INSTALLATION_COMPLETE.md](./INSTALLATION_COMPLETE.md)** - Overview of what was downloaded
2. **[Quick Reference Guide](./QUICK_REFERENCE.md)** - Your daily reference for rules, tokens, and patterns

### For Implementation:
- **[Typography Guidelines](./foundations/typography-guidelines.md)** - Font families, sizes, and usage
- **[Button Specifications](./components/buttons/standard-button-specification.md)** - Complete button token reference
- **[Modal Guidelines](./components/modals/modal-guidelines.md)** - Modal implementation and best practices
- **[Text Field Guidelines](./components/form-inputs/text-field-guidelines.md)** - Form input implementation

---

## 📚 Documentation Structure

```
/docs
├── README.md                                    # This file
├── INSTALLATION_COMPLETE.md                     # Installation summary
├── youforce-design-system.md                    # YDS overview
├── QUICK_REFERENCE.md                           # Daily reference ⭐
├── foundations/
│   └── typography-guidelines.md
└── components/
    ├── buttons/
    │   └── standard-button-specification.md
    ├── modals/
    │   └── modal-guidelines.md
    └── form-inputs/
        └── text-field-guidelines.md
```

---

## 🎯 Core YDS Principles

### Design Principles
- **Clarity First**: Function over form - interfaces should be direct and unambiguous
- **Human & Approachable**: Professional but not robotic - design with empathy
- **Inclusive by Default**: Accessibility baked in, not added as afterthought

### Token System
- **Use Semantic Tokens Only**: Always use `$.Themes.Light.ref.*` tokens
- **Never Use Primitives**: Forbidden to use `$.Global.Core.*` tokens directly
- **Component Scoping**: Only use component tokens for that exact component

---

## 🎨 Quick Token Reference

### Typography
```css
font-family: 'Open Sans', sans-serif;  /* Primary - All UI text */
font-family: 'Ubuntu', sans-serif;     /* Secondary - Special headings */
font-family: 'Inter', sans-serif;      /* Tertiary - Numerical data only */
```

### Common Colors
```css
/* Text */
--theme-ref-text-default              /* Primary text: #252626 */
--theme-ref-text-secondary            /* Secondary text: #6b6b6b */
--theme-ref-text-inverse              /* Light text: #ffffff */

/* Backgrounds */
--theme-ref-fill-default-enabled      /* White: #ffffff */
--theme-ref-fill-default-muted        /* Light grey: #f2f2f2 */
--theme-ref-fill-primary-enabled      /* Brand green: #2d7048 */

/* Borders */
--theme-ref-border-moderate           /* Default border: #dadada */
--theme-ref-border-default-hover      /* Hover: #1482cc */
--theme-ref-border-focused            /* Focus ring: #1482cc */
```

### Spacing & Sizing
```css
--padding-sm: 8px;
--padding-lg: 16px;
--dimension-small: 32px;    /* Button/input height */
--dimension-medium: 40px;
--dimension-large: 48px;
```

---

## 🔧 Implementation Guidelines

### Buttons
```tsx
<Button
  variant="primary"     // or "default" | "secondary" | "tertiary"
  size="small"         // Default for all buttons
  className="..."
>
  Action
</Button>
```

### Typography
```tsx
{/* Heading */}
<h2 className="text-[23px] font-['Open_Sans'] font-medium text-[var(--theme-ref-text-default)]">
  Section Title
</h2>

{/* Body Text */}
<p className="text-[14px] font-['Open_Sans'] text-[var(--theme-ref-text-default)]">
  Content text
</p>
```

### Input Fields
```tsx
<div className="space-y-2">
  <label htmlFor="name" className="text-[12px] font-bold font-['Open_Sans'] text-[var(--theme-ref-text-secondary)]">
    Name*
  </label>
  <input
    id="name"
    className="h-12 px-4 
               bg-[var(--theme-ref-fill-default-enabled)] 
               border border-[var(--theme-ref-border-moderate)]
               rounded-lg
               text-[14px] font-['Open_Sans']
               focus:ring-2 focus:ring-[var(--theme-ref-border-focused)]"
  />
</div>
```

---

## ❌ Common Mistakes to Avoid

### 🚫 DON'T:
```tsx
// Wrong - Using primitive tokens
<div className="bg-[var(--global-yds-green-70)]">

// Wrong - Using Tailwind typography classes  
<p className="text-xl font-bold">

// Wrong - System fonts
<p className="font-sans">

// Wrong - Hardcoded values
<button className="h-8 px-4 bg-[#2d7048]">
```

### ✅ DO:
```tsx
// Correct - Semantic tokens
<div className="bg-[var(--theme-ref-fill-primary-enabled)]">

// Correct - Explicit pixel sizes with YDS fonts
<p className="text-[23px] font-['Open_Sans'] font-medium">

// Correct - Using design system tokens
<button className="h-[var(--dimension-small)] px-[var(--padding-lg)] bg-[var(--theme-ref-fill-primary-enabled)]">
```

---

## ♿ Accessibility

All YDS components are designed to meet:
- **WCAG 2.2** compliance
- **European Accessibility Act** standards
- **Screen reader** compatibility
- **Keyboard navigation** support

### Key Requirements:
- Associate labels with inputs using `htmlFor` and `id`
- Include `aria-*` attributes where needed
- Maintain 4.5:1 color contrast for text
- Provide focus indicators
- Trap focus in modals
- Return focus to triggering element on modal close

---

## 🌐 External Resources

### Official Sources
- **GitHub Repository**: https://github.com/niels008/supernovadocs
- **Slack Channel**: #yfo-product-design (Visma Enterprise Slack)

### Standards & Guidelines
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [European Accessibility Act](https://ec.europa.eu/social/main.jsp?catId=1202)

---

## 📦 What's Available in Full YDS

The complete Youforce Design System includes 50+ components across categories:

### Foundations
- Colour (Palette, Specification)
- Typography (Guidelines, Examples)
- Spacings (Design, Examples)
- Elevation, Radius, States
- Icons, Pictograms
- Accessibility Guidelines

### Components
- **Buttons**: Standard, Directional, Dropdown, Facet, Group, Split
- **Modals**: Modal, Drawer, Document Drawer
- **Navigation**: Breadcrumb, Tabs, Stepper, Menus, Segmented Control
- **Form Controls**: Checkbox, Radio, Switch, Search Field
- **Form Inputs**: Text Field, Text Area, Combobox, Date Picker, Dropdown, Time Picker
- **Content**: Badge, Card, Lists, Table, Upload File, Inline Link
- **Situation**: Alert, Toast, Snackbar, Progress Indicators
- **Message**: Tooltip, Comment Field

### Patterns
- Filters
- Empty State
- Error Pages

### Data Visualization
- Palettes (Sequential, Categorical, Diverging)
- Best Practices
- Specifications

---

## 🔄 Keeping Documentation Updated

This documentation was downloaded from the GitHub repository. To update:

1. Check the [GitHub repo](https://github.com/niels008/supernovadocs) for updates
2. Request additional component documentation as needed
3. Contact the design team via Slack (#yfo-product-design)

---

## 💡 Need More?

If you need additional components documented:
- Request specific component guidelines
- Ask for pattern documentation
- Request accessibility criteria details
- Get data visualization specifications

All components from the full YDS repository are available to be documented locally as needed.

---

## 📞 Support

For questions, feedback, or requests:
- **Slack**: #yfo-product-design
- **Documentation Issues**: Refer to the GitHub repository
- **Implementation Questions**: Check QUICK_REFERENCE.md first

---

**Remember**: The [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) is your go-to daily guide. Bookmark it! ⭐