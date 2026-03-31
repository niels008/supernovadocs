
# Guidelines

---

A **Directional Button** is a button used for sequential navigation, guiding a user **"Back"** or **"Next"** through a multi&hyphen;step process, such as a wizard, a form, or a paginator. It can also refer to icon&hyphen;only buttons used to move content (e.g., "up" or "down" in a list).

---

## Usage

Use directional buttons to help users navigate a linear flow or sequence.


### Do's and Don'ts

- **Use for sequential steps.** Ideal for multi&hyphen;page forms, wizards, setup guides, and paginators.

- **Use icons to reinforce direction.** A "Back" button should have a left&hyphen;pointing arrow, and a "Next" button should have a right&hyphen;pointing arrow.

- **Be consistent.** Place "Back" on the bottom&hyphen;left and "Next" on the bottom&hyphen;right of the content area.

- **Don't use for non&hyphen;sequential actions.** For actions like "Save," "Submit," or "Cancel," use a standard **Button** or **Primary Button**.

- **Don't use for site navigation.** For navigating main app sections, use the **Main Navigation** or **Tabs**.

---

## Behavior and UI Guidelines

### Behavior

- **"Next" / "Continue"**: Moves the user to the subsequent step in the flow. This is often styled as a **Primary Button** on the final step ("Submit," "Finish") but as a **Secondary Button** on intermediate steps.

- **"Back" / "Previous"**: Moves the user to the preceding step. This should always be styled as a **Secondary** or **Ghost Button** to give it less emphasis than the forward&hyphen;moving action.

- **State Change:** When clicked, the button either navigates to a new URL or updates the state of the current view to show the next/previous content.

### UI Guidelines

- **Placement:** In a wizard or form, "Back" is placed on the left, and "Next" is on the right. In a paginator, "Previous" is on the left, and "Next" is on the right of the page numbers.

- **Labels:** Use clear and consistent labels.

- **Icon&hyphen;Only:** For paginators or carousels, a simple arrow icon button is acceptable, as long as it has an accessible name.

---

## Accessibility

This is the most critical part of a directional button: **it can be a link or a button, and you must use the correct one.**

- **Use an **`<a>`** (Link) if:**

- **Use a **`<button>`** if:**

### Keyboard Interaction

- If it's a `<button>`, it must be focusable (`Tab`) and activatable (`Enter` / `Space`).

- If it's an `<a>` link, it must be focusable (`Tab`) and activatable (`Enter`).

### ARIA Roles & Attributes

- **Icon&hyphen;Only Buttons:** An icon&hyphen;only button **must** have an `aria&hyphen;label` to describe its function.

- **Contextual Labels:** For "Next" or "Back" buttons, provide a more descriptive `aria&hyphen;label` if the visible text is too simple.

---

## Web Specific

- The "button vs. link" distinction is the most common implementation error. Using an `<a>` tag with `href="&num;"` and a click handler is incorrect. If it's not navigating, use a `<button>`.

- **Forward:** "Next," "Continue"

- **Backward:** "Back," "Previous"

- The action navigates the user to a **new URL** (a new page).

- **Example:** `Next step is at /wizard/step&hyphen;2`.

- The action **changes the state of the current page** without a full reload.

- **Example:** In a single&hyphen;page app wizard where content is shown/hidden dynamically.

- **Example:** `<button aria&hyphen;label="Next page"><svg>...</svg></button>`

- **Example:** `<button aria&hyphen;label="Back to step 2: Your details">Back</button>`