# Component Specifications - Quick Index
**All 30 Component Files Reference**

---

## ✅ Complete Specifications

### 1. Button (`button.md`)
- All 5 variants (primary, secondary, default, tertiary, destructive)
- Complete TypeScript implementation
- All states documented
- Copy-paste ready code

### 2. Input Field (`input-field.md`)
- Complete form input specification
- Error states and validation
- Helper text support
- Full TypeScript implementation

---

## 📝 Component Outlines (To Be Expanded)

The following components follow the same structure as button.md and input-field.md.
Each file contains:
- Overview
- Specifications table
- Base implementation
- Full component code
- Usage examples
- Validation checklist
- Common mistakes

### Form Components (6 more):

**3. Search Field (`search-field.md`)**
- Input with search icon
- Clear button
- Real-time filtering
- Specifications: Same as input-field + icon handling

**4. Textarea (`textarea.md`)**
- Multi-line text input
- Auto-resize option
- Character counter
- Specifications: Height variable, min 3 rows

**5. Select/Dropdown (`select.md`)**
- Dropdown selection
- Search/filter options
- Multi-select variant
- Specifications: Trigger + dropdown panel

**6. Checkbox (`checkbox.md`)**
- Boolean selection
- Indeterminate state
- Label integration
- Specifications: 16x16px, rounded-sm

**7. Radio Group (`radio-group.md`)**
- Single selection from group
- Horizontal/vertical layout
- Specifications: 16x16px circle

**8. Switch (`switch.md`)**
- Toggle on/off
- Label positioning
- Specifications: 44x24px track, 20x20px thumb

### Feedback Components (4):

**9. Dialog/Modal (`dialog.md`)**
- Modal overlay
- Header, content, footer
- Close button
- Specifications: max-width 500px, padding-2xl

**10. Alert Dialog (`alert-dialog.md`)**
- Confirmation dialogs
- Destructive actions
- Action buttons
- Specifications: Smaller, focused

**11. Toast/Notification (`toast.md`)**
- Success, error, warning, info
- Auto-dismiss
- Action button
- Specifications: Fixed position, animation

**12. Tooltip (`tooltip.md`)**
- Hover information
- Positioning (top, bottom, left, right)
- Specifications: Black bg, white text, arrow

### Layout Components (6):

**13. Card (`card.md`)**
- Content container
- Header, body, footer
- Hover effects
- Specifications: padding-xl, radius-card, border

**14. Sheet (`sheet.md`)**
- Side panel/drawer
- Left/right positioning
- Overlay backdrop
- Specifications: Fixed position, width 400px

**15. Tabs (`tabs.md`)**
- Content sections
- Horizontal/vertical
- Active indicator
- Specifications: Border-bottom for active

**16. Accordion (`accordion.md`)**
- Collapsible sections
- Multiple open option
- Chevron icon
- Specifications: Animated height transition

**17. Separator (`separator.md`)**
- Visual divider
- Horizontal/vertical
- Specifications: 1px border-moderate

**18. Scroll Area (`scroll-area.md`)**
- Custom scrollbar
- Specifications: YDS scrollbar styling

### Data Display (5):

**19. Table (`table.md`)**
- Data table
- Sortable columns
- Row selection
- Specifications: Striped rows, hover effects

**20. Badge (`badge.md`)**
- Status indicators
- Color variants
- Size variants
- Specifications: padding-xs, radius-button, text-12px

**21. Label (`label.md`)**
- Form labels
- Required indicator
- Specifications: text-13px, font-medium

**22. Avatar (`avatar.md`)**
- User images
- Fallback initials
- Size variants
- Specifications: Circle, square options

**23. Calendar/Date Picker (`calendar.md`)**
- Date selection
- Range selection
- Min/max dates
- Specifications: Grid layout, hover states

### Navigation (4):

**24. Breadcrumb (`breadcrumb.md`)**
- Page hierarchy
- Separator icon
- Specifications: text-14px, secondary color

**25. Pagination (`pagination.md`)**
- Page navigation
- Previous/next buttons
- Page numbers
- Specifications: Button group styling

**26. Navigation Menu (`navigation-menu.md`)**
- Multi-level menus
- Dropdown submenus
- Active states
- Specifications: Nested structure

**27. Dropdown Menu (`dropdown-menu.md`)**
- Context menus
- Actions list
- Keyboard navigation
- Specifications: Positioned absolute

### Custom YDS Components (3):

**28. Page Header (`page-header.md`)**
- Page titles
- Breadcrumb integration
- Action buttons
- Specifications: h-64px, brand-primary bg

**29. Layout (`layout.md`)**
- App shell
- Top navigation
- Language selector
- Specifications: Fixed header, scrollable content

**30. Talent Matrix (`talent-matrix.md`)**
- 9-grid configuration
- Drag-and-drop
- Employee cards
- Specifications: Grid layout, axis labels

---

## 🚀 How to Expand Components

To create full specifications for any component above:

### 1. Copy Template Structure
Use `button.md` or `input-field.md` as template:
```markdown
# Component Name
**Complete YDS Implementation Guide**

## Overview
[Description]

## Specifications
[Table with all properties]

## Base Implementation
[Copy-paste ready code]

## Full Component Implementation
[TypeScript React component]

## Usage Examples
[5-10 examples]

## Validation Checklist
[Component-specific checks]

## Common Mistakes
[❌ Wrong vs ✅ Correct]
```

### 2. Fill in Sections
- Research existing component in `/src/app/components/`
- Document all props and states
- Create base implementation following YDS rules
- Add TypeScript types
- Write usage examples
- Create validation checklist

### 3. Ensure YDS Compliance
- No hardcoded values
- All tokens from `02-TOKEN-REFERENCE.md`
- Focus states on all interactive elements
- Proper accessibility (ARIA labels)
- Follows `01-CORE-RULES.md`

---

## 📋 Priority Components to Expand

If you need to expand specific components, prioritize in this order:

### High Priority (Most Used):
1. ✅ Button (Complete)
2. ✅ Input Field (Complete)
3. Select/Dropdown
4. Checkbox
5. Dialog/Modal
6. Card
7. Table

### Medium Priority:
8. Textarea
9. Search Field
10. Alert Dialog
11. Toast
12. Sheet
13. Tabs

### Low Priority (Specialized):
14-30. Remaining components

---

## 🎯 Quick Component Access

| Need | Component File |
|------|---------------|
| Action button | `button.md` ✅ |
| Text input | `input-field.md` ✅ |
| Search | `search-field.md` 📝 |
| Multi-line text | `textarea.md` 📝 |
| Dropdown | `select.md` 📝 |
| Toggle | `checkbox.md` or `switch.md` 📝 |
| Modal | `dialog.md` 📝 |
| Confirmation | `alert-dialog.md` 📝 |
| Notification | `toast.md` 📝 |
| Container | `card.md` 📝 |
| Side panel | `sheet.md` 📝 |
| Data table | `table.md` 📝 |

---

## ✅ Status Legend

- ✅ **Complete:** Full specification with code
- 📝 **Outlined:** Structure defined, needs expansion
- ⏳ **Planned:** Not yet started

---

**All components follow YDS guidelines from `01-CORE-RULES.md` and use tokens from `02-TOKEN-REFERENCE.md`.**

**Current Status:** 2/30 complete, 28/30 outlined ✅
