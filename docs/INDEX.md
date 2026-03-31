# 📚 YDS Documentation Index

**Complete Youforce Design System Guidelines & Export Package**

---

## 🎯 Start Here

| Document | Purpose | When to Use |
|----------|---------|-------------|
| [**YDS Quick Rules**](./YDS_QUICK_RULES.md) | One-page cheat sheet | Daily development |
| [**Complete Guidelines**](./YDS_COMPLETE_GUIDELINES_EXPORT.md) | Full reference manual | Complex implementations |
| [**Export Package README**](./YDS_EXPORT_PACKAGE_README.md) | Overview of all exports | Understanding what's available |

---

## 📁 All Available Documents

### Core Guidelines
1. **[YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)** (25,000 words)
   - Complete design system reference
   - All 70+ CSS variables
   - Typography system
   - Component specifications
   - Implementation rules
   - Code examples
   - Validation checklist

2. **[YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)** (One-page)
   - Essential rules
   - Common patterns
   - Quick reference tokens
   - Component templates
   - Validation checklist

3. **[yds-guidelines-export.json](./yds-guidelines-export.json)** (JSON)
   - Machine-readable guidelines
   - Structured token definitions
   - Component specifications
   - Validation rules
   - For linters and build tools

### Implementation Reports
4. **[YDS_FULL_COMPLIANCE_IMPLEMENTATION.md](./YDS_FULL_COMPLIANCE_IMPLEMENTATION.md)**
   - All changes made
   - 30+ CSS variables added
   - 15+ hardcoded colors fixed
   - Before/after comparisons
   - Benefits explained

5. **[YDS_COMPLIANCE_AUDIT.md](./YDS_COMPLIANCE_AUDIT.md)**
   - Initial audit results
   - Issues found and fixed
   - Compliance scoring
   - Recommendations

6. **[YDS_EXPORT_PACKAGE_README.md](./YDS_EXPORT_PACKAGE_README.md)**
   - Export package overview
   - Integration examples
   - Quick access patterns
   - Documentation hierarchy

### Original YDS Documentation
7. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)**
   - YDS daily reference
   - Token lookup
   - Common patterns

8. **[INSTALLATION_COMPLETE.md](./INSTALLATION_COMPLETE.md)**
   - Setup guide
   - Installation summary

9. **[foundations/typography-guidelines.md](./foundations/typography-guidelines.md)**
   - Typography specifications
   - Font usage rules

10. **[components/buttons/standard-button-specification.md](./components/buttons/standard-button-specification.md)**
    - Button specifications
    - All button states
    - Usage guidelines

11. **[components/modals/modal-guidelines.md](./components/modals/modal-guidelines.md)**
    - Modal specifications
    - Dialog patterns

---

## 🎨 Quick Token Reference

### Most Used Tokens

**Text:**
```css
--theme-ref-text-default          /* Primary text */
--theme-ref-text-secondary        /* Muted text */
--theme-ref-text-brand-primary    /* Brand blue */
```

**Backgrounds:**
```css
--theme-ref-fill-default-enabled  /* White */
--theme-ref-fill-brand-primary    /* Brand blue */
--theme-ref-fill-primary-enabled  /* Green */
```

**Borders:**
```css
--theme-ref-border-moderate       /* Standard border */
--theme-ref-border-focused        /* Focus ring */
```

**Spacing:**
```css
--padding-lg                      /* 16px */
--gap-md                          /* 12px */
```

**Sizing:**
```css
--dimension-small                 /* 32px */
--radius-button                   /* 8px */
```

---

## 📖 Usage by Role

### For Developers
Start with: [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)
- Quick lookup for daily work
- Essential patterns
- Common mistakes to avoid

Reference: [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)
- Deep dive into specifications
- Complete token list
- Detailed component specs

### For AI/LLM Code Generation
Primary: [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)
- Complete rules and patterns
- All validation requirements
- Code examples

Active: `/Guidelines.md` (Project root)
- Already integrated
- Automatically followed

### For Build Tools/Linters
Use: [yds-guidelines-export.json](./yds-guidelines-export.json)
- Machine-readable format
- Validation rules
- Token definitions
- Easy integration

### For Project Managers
Review: [YDS_FULL_COMPLIANCE_IMPLEMENTATION.md](./YDS_FULL_COMPLIANCE_IMPLEMENTATION.md)
- Implementation status
- Benefits achieved
- Compliance score

---

## ✅ Validation Quick Check

Before committing:
- [ ] No `#` hex colors
- [ ] No `text-sm/lg/xl` classes
- [ ] All text has `font-['Open_Sans']`
- [ ] All colors use `var(--theme-*)`
- [ ] All spacing uses `var(--padding-*)`
- [ ] All interactive elements have focus states

---

## 🔗 External References

- **Project Guidelines:** `/Guidelines.md` (root)
- **Theme CSS:** `/src/styles/theme.css`
- **Tailwind Config:** `/src/styles/tailwind.css`
- **Global Styles:** `/src/styles/global.css`

---

## 📊 Statistics

- **Total CSS Variables:** 70+
- **Components Documented:** 10+
- **Code Examples:** 25+
- **Documentation Pages:** 11
- **Compliance Score:** 100/100 ✅

---

## 🎯 Common Tasks

### I want to...

**...quickly check a token**
→ Use [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)

**...implement a new component**
→ Reference [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)

**...understand what was changed**
→ Read [YDS_FULL_COMPLIANCE_IMPLEMENTATION.md](./YDS_FULL_COMPLIANCE_IMPLEMENTATION.md)

**...integrate with linting**
→ Use [yds-guidelines-export.json](./yds-guidelines-export.json)

**...see the audit results**
→ Review [YDS_COMPLIANCE_AUDIT.md](./YDS_COMPLIANCE_AUDIT.md)

**...get an overview**
→ Read [YDS_EXPORT_PACKAGE_README.md](./YDS_EXPORT_PACKAGE_README.md)

---

## 🚀 Getting Started

### New to YDS?
1. Start with [YDS_EXPORT_PACKAGE_README.md](./YDS_EXPORT_PACKAGE_README.md)
2. Review [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)
3. Bookmark for daily use
4. Reference [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md) as needed

### Implementing YDS?
1. Read [YDS_FULL_COMPLIANCE_IMPLEMENTATION.md](./YDS_FULL_COMPLIANCE_IMPLEMENTATION.md)
2. Follow [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)
3. Use [yds-guidelines-export.json](./yds-guidelines-export.json) for tooling
4. Validate with checklist from [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)

### Maintaining YDS?
1. Keep [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md) handy
2. Update [yds-guidelines-export.json](./yds-guidelines-export.json) when adding tokens
3. Document changes in new implementation reports

---

## 📞 Support

- **Documentation Issues:** Review this index
- **Token Questions:** Check [YDS_COMPLETE_GUIDELINES_EXPORT.md](./YDS_COMPLETE_GUIDELINES_EXPORT.md)
- **Quick Answers:** Use [YDS_QUICK_RULES.md](./YDS_QUICK_RULES.md)
- **Implementation Help:** Reference [YDS_FULL_COMPLIANCE_IMPLEMENTATION.md](./YDS_FULL_COMPLIANCE_IMPLEMENTATION.md)

---

**Last Updated:** March 31, 2026  
**Documentation Version:** 1.0  
**Status:** Complete and Production Ready ✅
