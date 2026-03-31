# AI Code Generation Guidelines - Master Document
**Youforce Design System (YDS) - Complete AI Reference**

---

## 🎯 Purpose

This folder contains **complete, AI-optimized guidelines** for generating code that adheres to the Youforce Design System. Every component, pattern, and rule is documented with copy-paste ready examples.

---

## 📁 Folder Structure

```
/docs/ai-guidelines/
├── README.md                          ← You are here
├── 01-CORE-RULES.md                   ← Mandatory rules (READ FIRST)
├── 02-TOKEN-REFERENCE.md              ← All 70+ CSS variables
├── 03-TYPOGRAPHY-SYSTEM.md            ← Font rules and usage
├── 04-COLOR-SYSTEM.md                 ← Color token usage
├── 05-SPACING-SIZING.md               ← Layout tokens
├── components/
│   ├── button.md                      ← Button specifications
│   ├── input-field.md                 ← Input field specifications
│   ├── search-field.md                ← Search field specifications
│   ├── select.md                      ← Dropdown/select specifications
│   ├── checkbox.md                    ← Checkbox specifications
│   ├── dialog.md                      ← Modal/dialog specifications
│   ├── alert-dialog.md                ← Alert dialog specifications
│   ├── sheet.md                       ← Side panel specifications
│   ├── card.md                        ← Card specifications
│   ├── label.md                       ← Label specifications
│   ├── tooltip.md                     ← Tooltip specifications
│   ├── badge.md                       ← Badge specifications
│   ├── toast.md                       ← Toast notification specifications
│   ├── table.md                       ← Table specifications
│   ├── tabs.md                        ← Tabs specifications
│   ├── accordion.md                   ← Accordion specifications
│   ├── switch.md                      ← Switch toggle specifications
│   ├── radio-group.md                 ← Radio button specifications
│   ├── textarea.md                    ← Textarea specifications
│   ├── calendar.md                    ← Date picker specifications
│   ├── pagination.md                  ← Pagination specifications
│   ├── breadcrumb.md                  ← Breadcrumb specifications
│   ├── dropdown-menu.md               ← Context menu specifications
│   ├── navigation.md                  ← Navigation specifications
│   ├── page-header.md                 ← Page header specifications
│   ├── layout.md                      ← Layout component specifications
│   ├── talent-matrix.md               ← Talent matrix specifications
│   ├── quantity-selector.md           ← Stepper/quantity specifications
│   └── text-field.md                  ← Multi-line text field specifications
├── patterns/
│   ├── forms.md                       ← Form patterns
│   ├── lists.md                       ← List patterns
│   ├── navigation-patterns.md         ← Navigation patterns
│   ├── data-display.md                ← Data display patterns
│   ├── feedback.md                    ← Feedback patterns
│   └── layouts.md                     ← Layout patterns
└── templates/
    ├── component-template.md          ← Base component template
    ├── page-template.md               ← Full page template
    └── feature-template.md            ← Feature module template
```

---

## 🚨 CRITICAL: Start Here

### Before Generating ANY Code:

1. **READ:** `01-CORE-RULES.md` (5 minutes)
2. **REFERENCE:** `02-TOKEN-REFERENCE.md` (lookup as needed)
3. **FOLLOW:** Component-specific file in `/components/`

---

## 🎨 Quick Rules Summary

### ❌ NEVER Use These:

```tsx
// FORBIDDEN PATTERNS:
bg-[#116fae]                          // Hardcoded hex color
text-sm, text-lg, text-xl             // Tailwind typography classes
<span className="font-bold">          // Missing font-family
bg-[var(--global-yds-green-70)]       // Primitive token
p-4, px-6, gap-4                      // Hardcoded spacing
rounded-sm, rounded-lg                // Tailwind radius classes
```

### ✅ ALWAYS Use These:

```tsx
// REQUIRED PATTERNS:
bg-[var(--theme-ref-fill-brand-primary)]     // CSS variable for color
text-[14px] font-['Open_Sans']               // Explicit size + font
<span className="font-['Open_Sans'] font-bold">  // With font-family
bg-[var(--theme-ref-fill-primary-enabled)]   // Semantic token
p-[var(--padding-lg)]                        // CSS variable spacing
rounded-[var(--radius-button)]               // CSS variable radius
```

---

## 📖 Component Quick Access

| Component | File | Common Use Cases |
|-----------|------|------------------|
| **Button** | `components/button.md` | Primary actions, form submits, navigation |
| **Input Field** | `components/input-field.md` | Text input, form fields |
| **Search Field** | `components/search-field.md` | Search functionality |
| **Select** | `components/select.md` | Dropdown selections |
| **Checkbox** | `components/checkbox.md` | Multi-select, boolean options |
| **Dialog** | `components/dialog.md` | Modals, confirmations |
| **Alert Dialog** | `components/alert-dialog.md` | Warnings, destructive actions |
| **Sheet** | `components/sheet.md` | Side panels, filters |
| **Card** | `components/card.md` | Content containers |
| **Table** | `components/table.md` | Data tables, grids |
| **Tabs** | `components/tabs.md` | Content sections |
| **Toast** | `components/toast.md` | Notifications, feedback |

---

## 🎯 Token Quick Reference

### Most Used Tokens:

```css
/* Text Colors */
--theme-ref-text-default              /* #252626 - Primary text */
--theme-ref-text-secondary            /* #8a8a8a - Muted text */
--theme-ref-text-brand-primary        /* #116fae - Brand blue text */

/* Backgrounds */
--theme-ref-fill-default-enabled      /* #ffffff - White */
--theme-ref-fill-brand-primary        /* #116fae - Brand blue */
--theme-ref-fill-primary-enabled      /* #2d7048 - Green */

/* Borders */
--theme-ref-border-moderate           /* #dadada - Standard border */
--theme-ref-border-focused            /* #1482cc - Focus ring */

/* Spacing */
--padding-lg                          /* 16px - Standard padding */
--gap-md                              /* 12px - Standard gap */

/* Sizing */
--dimension-small                     /* 32px - Button/input height */
--radius-button                       /* 8px - Button radius */
```

---

## 🔄 Workflow for AI Code Generation

### Step 1: Identify Component Type
- Is it a button? → `components/button.md`
- Is it a form input? → `components/input-field.md`
- Is it a modal? → `components/dialog.md`
- Custom component? → Use `templates/component-template.md`

### Step 2: Copy Base Template
- Each component file has a "Base Implementation" section
- Copy the entire template as starting point

### Step 3: Apply Customization
- Modify props/content as needed
- **NEVER** change the CSS variable usage
- **ALWAYS** maintain font-family declarations

### Step 4: Validate
- Use validation checklist in component file
- Check against forbidden patterns
- Verify all interactive states

---

## 📋 Validation Checklist

Before outputting code, verify:

- [ ] No hardcoded hex colors (`#ffffff`, `rgb()`, etc.)
- [ ] No Tailwind typography classes (`text-sm`, `text-lg`)
- [ ] All text has explicit `font-['Open_Sans']` or `font-['Ubuntu']`
- [ ] All sizes use explicit pixel values (`text-[14px]`)
- [ ] All spacing uses CSS variables (`p-[var(--padding-lg)]`)
- [ ] Only semantic tokens used (no `--global-*`)
- [ ] All interactive elements have focus states
- [ ] All inputs have proper labels/ARIA
- [ ] All disabled states properly styled
- [ ] Component matches YDS specifications

---

## 🎨 Typography Quick Reference

### Font Families (ONLY USE THESE):
```tsx
font-['Open_Sans']   // Primary UI font - use for 90% of text
font-['Ubuntu']      // Headings only - use sparingly
```

### Font Sizes:
```tsx
text-[12px]   // Small labels, helper text
text-[14px]   // Body text, standard UI (MOST COMMON)
text-[16px]   // Emphasized body text
text-[20px]   // Small headings, dialog titles
text-[23px]   // Medium headings
text-[29px]   // Large headings
```

### Font Weights:
```tsx
font-normal      // 400 - Regular text
font-medium      // 500 - Slightly emphasized
font-semibold    // 600 - Emphasized
font-bold        // 700 - Strong emphasis
```

---

## 🚀 Example: Complete Component Generation

### Request: "Create a login form"

**Step 1:** Identify components needed:
- 2x Input Field → `components/input-field.md`
- 1x Button → `components/button.md`
- 1x Card (container) → `components/card.md`

**Step 2:** Copy templates from each file

**Step 3:** Combine with form pattern → `patterns/forms.md`

**Step 4:** Validate against checklist

**Step 5:** Output complete code

---

## 💡 Pro Tips for AI

### 1. **Always Start with Component Files**
Don't guess the implementation. Each component has exact specifications.

### 2. **Use Find/Replace for Consistency**
When you see a pattern that works, reuse it across similar components.

### 3. **Focus States Are Mandatory**
Every interactive element MUST have:
```tsx
focus:border-[var(--theme-ref-border-focused)]
focus:ring-[3px]
focus:ring-[var(--theme-ref-border-focused)]/20
focus:outline-none
```

### 4. **Font-Family on Everything**
If it's text, it needs `font-['Open_Sans']`. No exceptions.

### 5. **Button Size Default**
Unless specified otherwise, buttons are always `size="small"` (32px height).

---

## 📚 Common Patterns

### Pattern 1: Form with Validation
See: `patterns/forms.md`

### Pattern 2: Data Table with Actions
See: `patterns/data-display.md` + `components/table.md`

### Pattern 3: Modal with Form
See: `components/dialog.md` + `patterns/forms.md`

### Pattern 4: List with Search
See: `patterns/lists.md` + `components/search-field.md`

### Pattern 5: Multi-step Process
See: `patterns/navigation-patterns.md` + `components/tabs.md`

---

## 🔍 Token Lookup

### Need a token? Check these in order:

1. **Color needed?** → `04-COLOR-SYSTEM.md`
2. **Spacing needed?** → `05-SPACING-SIZING.md`
3. **Typography needed?** → `03-TYPOGRAPHY-SYSTEM.md`
4. **Everything else?** → `02-TOKEN-REFERENCE.md`

---

## 🎯 Component Complexity Guide

### Simple (5 min implementation):
- Button, Label, Badge, Tooltip

### Medium (10 min implementation):
- Input Field, Search Field, Checkbox, Card

### Complex (20 min implementation):
- Select, Dialog, Sheet, Table

### Advanced (30+ min implementation):
- Talent Matrix, Calendar, Navigation System

---

## ⚠️ Common Mistakes to Avoid

### Mistake #1: Using Tailwind Classes
```tsx
// ❌ WRONG
<p className="text-lg font-bold">

// ✅ CORRECT
<p className="text-[20px] font-['Open_Sans'] font-bold">
```

### Mistake #2: Missing Focus States
```tsx
// ❌ WRONG
<button className="bg-blue-500">

// ✅ CORRECT
<button className="
  bg-[var(--theme-button-confirmatory-primary-surface-enabled)]
  focus:border-[var(--theme-ref-border-focused)]
  focus:ring-[3px]
">
```

### Mistake #3: Hardcoded Colors
```tsx
// ❌ WRONG
<div className="bg-[#116fae]">

// ✅ CORRECT
<div className="bg-[var(--theme-ref-fill-brand-primary)]">
```

### Mistake #4: Missing Font Family
```tsx
// ❌ WRONG
<span className="text-[14px]">

// ✅ CORRECT
<span className="text-[14px] font-['Open_Sans']">
```

---

## 📊 Compliance Score Target

**Goal:** 100/100 YDS Compliance

### Scoring Criteria:
- **Colors (20 pts):** All use CSS variables
- **Typography (20 pts):** All use explicit fonts and sizes
- **Spacing (15 pts):** All use CSS variable spacing
- **Components (20 pts):** Match specifications exactly
- **Accessibility (15 pts):** Focus states, ARIA labels
- **States (10 pts):** Hover, focus, disabled all present

---

## 🎉 Success Criteria

Code is ready to merge when:

✅ Passes all validation checklist items  
✅ Matches component specification exactly  
✅ Uses only semantic tokens  
✅ Has explicit typography  
✅ Includes all interactive states  
✅ Has proper accessibility  
✅ Follows YDS patterns  

---

## 📞 Quick Help

**Need to:**
- Find a color token? → `04-COLOR-SYSTEM.md`
- Find a spacing value? → `05-SPACING-SIZING.md`
- Implement a button? → `components/button.md`
- Create a form? → `patterns/forms.md`
- Understand the rules? → `01-CORE-RULES.md`

---

## 🔗 Related Documentation

- **Main Guidelines:** `/Guidelines.md` (project root)
- **CSS Variables:** `/src/styles/theme.css`
- **Tailwind Config:** `/src/styles/tailwind.css`
- **Complete Export:** `/docs/YDS_COMPLETE_GUIDELINES_EXPORT.md`

---

**This is your primary reference for AI code generation. Start with `01-CORE-RULES.md` and reference component files as needed.**

**Version:** 1.0  
**Last Updated:** March 31, 2026  
**Status:** Complete and Production Ready ✅
