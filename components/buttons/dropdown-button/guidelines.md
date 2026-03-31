
# Guidelines

---

A **Dropdown Button** (also known as a Menu Button) is a single button that, when clicked, reveals a dropdown menu of related, secondary actions. Unlike a split button, it does not have a default action; its only purpose is to open the menu.

---

## Usage

Use a dropdown button to group a set of related actions when you don't want to clutter the interface with multiple buttons. It's often used for "More" options or a list of context&hyphen;specific commands.


### Do's and Don'ts

- **Sort list items alphabetically** to make them easy to find.

- **Place informative icons** on the left side of the text (optional).

- **Use clear labels** for the button itself (e.g., "Actions," "Options") and for each menu item.

- **Don't mix destructive and non&hyphen;destructive actions** in the same menu.

- **Avoid abbreviations and long labels.** Keep all text concise.

- **Avoid using an ellipsis (...)** as the default button label, as this can be unclear.

- **Omit unnecessary punctuation** in menu items.

---

## Behavior and UI Guidelines

### Behavior

- **Trigger:** Clicking anywhere on the button opens the dropdown menu.

- **Menu Selection:** Clicking an item in the menu selects and performs that action, and the menu closes.

- **Closing:** The menu also closes if the user presses the `Esc` key or clicks outside the component.

- **Label:** The button's label should clearly indicate the nature of the actions within (e.g., "Page options," "More").

### UI Guidelines

- The component consists of a single button with a text label and a dropdown icon (e.g., a chevron) to indicate a menu will open.

- The dropdown menu appears directly below the button.

- If an item is not currently available, it should be disabled (grayed out) in the menu.

---

## Accessibility


A dropdown button must be implemented as an accessible menu.

- `Tab`**:** Moves focus to the button.

- `Enter`, `Space`, or `ArrowDown`: Opens the menu and places focus on the first item.

- `ArrowUp`** / **`ArrowDown`: Navigates through the menu items.

- `Enter`** / **`Space`: Activates the focused menu item and closes the menu.

- `Esc`: Closes the menu and returns focus to the button.

1. **Button:** The button element must have:

1. **Menu:** The dropdown list should follow the ARIA menu pattern:

---

## Web Specific

- This component is not a native HTML element and relies heavily on JavaScript to manage its state, focus, and ARIA attributes.

- It is crucial to ensure focus is managed correctly, especially when the menu is opened and closed.

---

## Developer Notes

- **Implementation:** The component should consist of a `<button>` element that toggles the visibility of the menu container.

- **State Management:** JavaScript is required to manage the `aria&hyphen;expanded` state on the button and the visibility of the menu.

- When the menu is closed, focus must be programmatically returned to the main button.

- **Semantic Menu:** Use `<ul>` and `<li>` elements with the appropriate `role` attributes for the menu to ensure it's structured correctly for assistive technologies.

- `aria&hyphen;haspopup="true"` (or `menu`) to indicate it opens a menu.

- `aria&hyphen;expanded="true/false"` to reflect the menu's open/closed state.

- `aria&hyphen;controls` to reference the `id` of the menu container.

- `role="menu"` on the `<ul>` container.

- `role="menuitem"` on each `<li>` or link element.