
# 1.3.3 Sensory Characteristics

---

## What this is about (in simple terms)

Users must be able to understand instructions **without needing to rely on visual or sensory clues** like:

- where something is on the screen (**left / right / above**)

- how something looks (**red button / circle icon / big field**)

- the shape or orientation (**the box with rounded corners**)

- sound cues (**you will hear a beep**)

This matters because some users:

- use screen readers

- zoom in heavily

- have color blindness

- cannot see icons clearly

- cannot hear audio cues

---

## Why it matters for UX

If instructions depend only on visual cues, users with disabilities may not be able to complete the task.
Good UX instructions should work for everyone — even if the user:

- can’t see colors

- can’t see the layout

- doesn’t recognize icons

- can’t hear sound

---

## What to avoid (fails WCAG)

### ❌ Examples

- “Click the **red** button to continue.”

- “Select the option **on the right**.”

- “Press the **round icon**.”

- “Required fields are highlighted in **yellow**.”

- “When you hear a sound, the upload is complete.”

---

## What to do instead (passes WCAG)

### ✅ Better alternatives

- “Click **Continue**.”

- “Select **Upload passport**.”

- “Select the **Settings** option.”

- “Required fields are marked with **&ast;** and explained in text.”

- “When the upload is complete, you will see the message: **Upload complete**.”

---

## Practical UX rule

You can still use visual cues (like color or layout), but **you must also include a text&hyphen;based instruction** that works without them.

---

## UX examples (common in flows)

### Example 1 — Buttons

❌ “Press the green button.”
✅ “Press **Submit**.”

### Example 2 — Error states

❌ “Fix the red fields.”
✅ “Fix the fields showing an error message (e.g. ‘Email is required’).”

### Example 3 — Upload components

❌ “Upload the front photo in the left box.”
✅ “Upload the file in the section labeled **Front side**.”

### Example 4 — Icons

❌ “Tap the camera icon.”
✅ “Tap **Take photo**.”

---

## Checklist (quick test)

Your instructions pass WCAG 1.3.3 if:
✅ Users can follow them without needing:

- color

- position on the screen

- shape/icon recognition

- sound

✅ Every instruction refers to:

- visible **text labels**

- clear **field names**

- meaningful **button text**

- error messages that are written out