
# 1.3.1 Info and Relationships

---

## What this is about (in simple terms)

Users must be able to understand the **structure and meaning** of the page — not just how it *looks*.
So if something is visually shown as:

- a heading

- a list

- a group of fields

- a label for an input

- a table

- a step&hyphen;by&hyphen;step process

…it must also be coded in a way that assistive technologies (like screen readers) can understand.

---

## Why it matters for UX

Many users don’t experience the UI visually.
Screen reader users rely on:

- headings to navigate

- labels to know what an input is

- groups to understand related fields

- proper reading order

If the structure is only “visual”, they may hear a confusing block of text and fields with no meaning.

---

## What this includes (common relationships)

This criterion covers things like:

- **Headings and sections**

- **Labels and inputs**

- **Error messages linked to the right field**

- **Groups of related fields** (e.g. address fields)

- **Lists** (bullets / numbered steps)

- **Tables** (with real headers)

- **Form instructions connected to the form**

---

## What to avoid (fails WCAG)

### ❌ Examples

- Using bold text as a “heading” instead of a real heading style/component

- Showing a label visually, but the input has no real label for screen readers

- Showing required fields only by layout or styling

- Error text that is not connected to the field it belongs to

- Fake lists (lines of text with dashes) instead of real bullet lists

- Tables made with layout grids, without headers

---

## What to do instead (passes WCAG)

### ✅ Better alternatives

- Use real **Heading components** (H1/H2/H3 structure)

- Ensure every input has a **programmatic label**

- Use proper **form groups** for related fields

- Use real **List components** for steps/instructions

- Use proper **Table structure** (headers + rows)

- Make sure errors are linked to the correct field (not just shown somewhere on the page)

---

## UX examples (very practical)

### Example 1 — Form labels

❌ Placeholder text used as the label
✅ Input has a visible label like **“Email address”** and it is connected to the input

---

### Example 2 — Required fields

❌ Required fields are only shown by styling (e.g. red border)
✅ Required fields are marked with text like **“Required”** or **&ast;** and the meaning is explained

---

### Example 3 — Step&hyphen;by&hyphen;step instructions

❌
“1. Upload front
2. Upload back
3. Submit”
(as plain text)
✅ Use a proper **numbered list** component so assistive tech reads it as steps

---

### Example 4 — Error messages

❌ Error appears at the top: “There is an error”
✅ Error appears near the field and is connected:
**Email address — “Enter a valid email address.”**

---

### Example 5 — Grouped fields

❌ Address fields are visually close but not grouped
✅ Use a group label like **“Address”** and make the fields part of the same group

---

## Practical UX rule

If your UI relies on spacing, alignment, bold text, or layout to show meaning, you must also provide that meaning through proper structure.

---

## Checklist (quick test)

Your UI passes WCAG 1.3.1 if:
✅ Headings are real headings (not just styled text)
✅ Every input has a connected label
✅ Lists are real lists
✅ Related fields are grouped correctly
✅ Tables have real headers
✅ Error messages are linked to the correct field
✅ Reading order makes sense without the visual layout