
# Guidelines

---

A **Button Group** is a component that visually joins two or more buttons together in a single container. It's used to group a set of related actions or to create a single&hyphen;select control (like a toggle) from a set of options.

---

## Usage

Use a button group to cluster related actions or options, signaling to the user that they are part of a unified set.


### When to Use

- **For a set of related actions:** (e.g., "Reply," "Forward," "Delete" on an email).

- **As a single&hyphen;select toggle:** (e.g., "List / Grid" view switcher, or "Left / Center / Right" text alignment).

### Do's and Don'ts

- **Use categorically related controls.** All buttons in the group should be related.

- **Provide a label** for the group (e.g., `aria&hyphen;label`) to describe its purpose.

- **Keep it simple.** Don't overwhelm the user with too many choices.

- **Avoid the burden of choice.** A button group should be for a small, simple set of actions.

- **Avoid using toggles for non&hyphen;binary states.** If it's a toggle group, options should be mutually exclusive opposites (e.g., On/Off).

---

## Behavior and UI Guidelines

### Behavior

- **Grouping:** The buttons are visually connected, often sharing borders, to show they are a set.

- **Toggle (Single&hyphen;Select):** When used as a toggle (like a segmented control), only one button in the group can be in an "active" or "pressed" state at a time. Clicking a new option deselects the previous one.

- **Standard Group:** When used for standard actions, each button is independent. Clicking one does not affect the state of the others.

### UI Guidelines

- All buttons within a group should have the same height.

- The visual styling (e.g., shared borders) makes it clear they are a single unit.

- When used as a toggle, the "active" or "pressed" button must have a clear, distinct visual style.

---

## Accessibility


Properly grouping the buttons is the most important accessibility consideration.

- **Keyboard Interaction:**

- **Accessible Name:** The group **must** have an accessible name so a screen reader can announce its purpose. Use `aria&hyphen;label` on the parent container.

- **ARIA Roles:**

- **Toggle State:** For toggle groups, the currently selected button **must** have `aria&hyphen;pressed="true"`, and all other buttons must have `aria&hyphen;pressed="false"`.

---

## Web Specific

- This component is built using standard `<button>` elements inside a container `<div>`.

- CSS is used to manage the visual "joining" of the buttons, typically by removing margins and collapsing borders.

---

## Developer Notes

- **Implementation:** Wrap your `<button>` elements in a container.

- **Apply **`role="group"` and a descriptive `aria&hyphen;label` to the container.

- If the group functions as a single&hyphen;select toggle, you must use JavaScript to manage the `aria&hyphen;pressed` state for each button.

**Example (Toggle Group):**

```html  
<div role="group" aria-label="Text alignment">
  <button type'="button" aria-pressed="true">Left</button>
  <button type="button" aria-pressed="false">Center</button>
  <button type="button" aria-pressed="false">Right</button>
</div>  
```

- **Standard Group:** If it's a simple group, users should be able to `Tab` between each button as a separate stop.

- **Toolbar Group:** If the group is inside a `role="toolbar"`, users should `Tab` to the group, then use `Left/Right Arrow Keys` to navigate *within* the group.

- **Example:** `aria&hyphen;label="Text alignment"`

- The parent container **must** have `role="group"`.

- If the button group is part of a larger toolbar (e.g., a text editor), the parent element should be `role="toolbar"`.