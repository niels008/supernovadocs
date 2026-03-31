
# 1.3.6 Identify Purpose

---

## What this is about (in simple terms)

The purpose of UI components must be identifiable by assistive technologies.
This is broader than 1.3.5.
While **1.3.5** is mainly about **form inputs** (name, email, address…),
**1.3.6** is about identifying the purpose of **other UI elements too**, such as:

- buttons

- links

- icons

- regions/sections

- common UI patterns

---

## Why it matters for UX

Some users rely on tools that interpret the UI semantically, such as:

- screen readers

- voice control (e.g. “click Search”)

- browser accessibility features

- assistive navigation tools

If the UI element’s purpose is not exposed properly, users may not be able to:

- understand what something does

- navigate efficiently

- interact using voice commands

---

## What this includes

This criterion applies to common UI purposes like:

- Search

- Navigation menus

- Footer

- Main content

- Help / support links

- Close buttons

- Download / upload actions

- Social links

- User profile menu

---

## What to avoid (fails WCAG)

### ❌ Examples

- A button only shows an icon (like 🔍) with no accessible name

- A “Close” action is only an X icon without a label

- A menu button is just “☰” without a name like “Menu”

- Regions/sections are not identified (everything is just a generic container)

- Multiple icons/buttons exist but all are announced as “button”

---

## What to do instead (passes WCAG)

### ✅ Better alternatives

- Ensure icons and controls have an accessible name:

- Use proper semantic elements for common page regions (where applicable)

- Make sure repeated UI patterns have consistent, identifiable purpose

---

## UX examples (very practical)

### Example 1 — Search icon

❌ A magnifying glass icon button announced as “button”
✅ Announced as **“Search”**

---

### Example 2 — Close button in a modal

❌ “X” icon only, no accessible name
✅ Accessible name: **Close**

---

### Example 3 — Navigation menu

❌ Hamburger icon with no label
✅ Accessible name: **Menu** or **Open navigation**

---

### Example 4 — Multiple icon buttons

❌ All announced as “button”
✅ Each has a clear purpose:

- “Edit”

- “Delete”

- “Download PDF”

- “View details”

---

## Practical UX rule

If a UI element is recognizable visually (icon, layout, common pattern), it must also be recognizable to assistive tech through a clear purpose/name.

---

## Checklist (quick test)

Your UI passes WCAG 1.3.6 if:
✅ Icon&hyphen;only buttons have accessible names
✅ Controls like Search, Close, Menu are clearly identified
✅ Common regions (navigation, main content, footer) are structured properly
✅ Assistive tech users can understand what each element is for
✅ Buttons and links are not generic (“button”, “link”) but meaningful

- “Search”

- “Close”

- “Open menu”

- “Upload file”