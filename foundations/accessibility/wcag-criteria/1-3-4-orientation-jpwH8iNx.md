
# 1.3.4 Orientation

---

## What this is about (in simple terms)

Users must be able to use the page in **both portrait and landscape** orientation.
The UI must not force people to rotate their device to complete a task.

---

## Why it matters for UX

Some users cannot easily rotate their device because of:

- physical disabilities

- mounted devices (wheelchair, desk mount, car mount)

- using tablets with keyboards

- personal comfort / mobility limitations

So if your app only works in one orientation, it can block users completely.

---

## What to avoid (fails WCAG)

### ❌ Examples

- A message that says: “Rotate your phone to continue.”

- The upload flow only works in landscape

- Buttons or key content disappear in portrait mode

- A page becomes unusable when rotated (overlapping UI, hidden actions)

---

## What to do instead (passes WCAG)

### ✅ Better alternatives

- Make layouts responsive so they work in both orientations

- Ensure important actions (like **Continue**, **Upload**, **Submit**) are always reachable

- Allow content to reflow instead of cutting off

- Support scrolling if needed (instead of forcing landscape)

---

## UX examples (very practical)

### Example 1 — Document upload page

❌ Upload area only fits in landscape, portrait shows cropped content
✅ Upload area scales and remains usable in portrait and landscape

---

### Example 2 — Form with multiple columns

❌ Two&hyphen;column layout breaks in portrait and fields overlap
✅ In portrait, fields stack vertically in a single column

---

### Example 3 — Fixed footer buttons

❌ In landscape, the keyboard covers the “Submit” button
✅ Button stays visible, or the page scrolls so it remains reachable

---

## Practical UX rule

Users should never be forced to rotate their device to complete the flow.

---

## Checklist (quick test)

Your UI passes WCAG 1.3.4 if:
✅ The page works in portrait and landscape
✅ No content or buttons disappear when rotated
✅ Layout adapts (reflows) instead of breaking
✅ Forms remain usable with the keyboard open
✅ No “rotate device” blocking screens are used