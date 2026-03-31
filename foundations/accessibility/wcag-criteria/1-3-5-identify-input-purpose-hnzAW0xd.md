
# 1.3.5 Identify Input Purpose

---

## What this is about (in simple terms)

If a form asks for common user information (like name, email, address), the input fields must be coded so browsers and assistive tech can recognize what they are.
This enables:

- **autofill**

- **screen reader clarity**

- better accessibility for users with cognitive disabilities

---

## Why it matters for UX

Many users rely on autofill or assistive tools to complete forms quickly and accurately.
If the field purpose isn’t identified properly:

- autofill may not work

- users may need to type everything manually

- screen reader users may not understand what type of data is expected

---

## What this includes

This applies to inputs like:

- First name / last name

- Email address

- Phone number

- Street address

- Postal code

- City / country

- Date of birth

- Credit card details (if relevant)

- Username (in some cases)

---

## What to avoid (fails WCAG)

### ❌ Examples

- A field label says “Your details” (too vague)

- A field is visually “Email” but coded as a generic text input with no purpose

- Placeholder&hyphen;only labels (“Enter email…”) with no real identification

- Custom components that block autofill and don’t expose purpose to assistive tech

---

## What to do instead (passes WCAG)

### ✅ Better alternatives

- Use clear labels like **Email address**, **First name**, **Postal code**

- Use the correct input purpose metadata (e.g. autocomplete tokens)

- Ensure custom input components still expose:

---

## UX examples (very practical)

### Example 1 — Email field

❌ Label: “Contact”
✅ Label: **Email address**
…and the input is identified as an email field for autofill

---

### Example 2 — Address fields

❌ One big field called “Address”
✅ Separate fields like:

- Street address

- City

- Postal code

- Country
…each with a clear purpose so autofill can fill correctly

---

### Example 3 — Name fields

❌ Label: “Full name” (when the system needs first + last separately)
✅ Use:

- **First name**

- **Last name**
…so autofill and assistive tech can understand it

---

## Practical UX rule

If the input is asking for common personal data, make sure the field purpose is machine&hyphen;readable — not just visually obvious.

---

## Checklist (quick test)

Your UI passes WCAG 1.3.5 if:
✅ Common personal data fields have clear labels
✅ Inputs support autofill (where appropriate)
✅ Custom components don’t break autofill or screen reader understanding
✅ Placeholder text is not the only way the purpose is communicated
✅ Fields like email/phone/address are identifiable by assistive tech

- label

- input type

- purpose (for autofill)