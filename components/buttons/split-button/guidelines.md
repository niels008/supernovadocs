
# Guidelines

---

A **Split Button** is a hybrid component that combines a standard button with a dropdown menu. The main button performs the default or most common action, while an attached dropdown trigger (a chevron or arrow) opens a list of additional, related commands.

---

## Usage

Use a split button to group a set of related commands when one of the actions is significantly more common than the others.


### Do's and Don'ts

- **Give each command a descriptive name** to clearly convey its purpose.

- **Order the list items** logically, either by popularity or alphabetically, to make them easy to find.

- **Include icons** for visual clarity (optional).

- **Display keyboard shortcuts** next to their commands if they are available.

- **Don't use the split button for navigation.** Use a link or a menu component instead.

- **Keep the list manageable.** Limit the total number of choices in the menu to less than 10&hyphen;12 to prevent overwhelming the user.

- **Disable irrelevant items.** If an option is not available for the current task, show it as disabled to prevent confusion.

---

## Behavior and UI Guidelines

### Behavior

- **Primary Action:** Clicking the main button (the left part) immediately performs the default action.

- **Dropdown Trigger:** Clicking the dropdown arrow (the right part) opens the menu of secondary actions. It does *not* perform the primary action.

- **Menu Selection:** Clicking an item in the dropdown menu selects and performs that action, and the menu closes.

- **Closing:** The menu also closes if the user presses the `Esc` key or clicks outside the component.

- **Disabled Items:** Disabled items in the menu are not interactive and cannot be selected.

### UI Guidelines

- The component consists of two visually distinct but connected parts: the main action button and the dropdown trigger.

- The dropdown menu appears directly below the button.

- The main button label should always reflect the default action.

---

## Accessibility

A split button is a complex component and must be implemented carefully to be accessible.

- **Keyboard Interaction:**

- **ARIA Roles & Attributes:**

---

## Web Specific

- This component is not a native HTML element and relies heavily on JavaScript to manage its state, focus, and ARIA attributes.

- Careful focus management is required to ensure a smooth keyboard&hyphen;only experience, especially when the menu is opened and closed.

---

## Developer Notes

- The core structure consists of two `<button>` elements side&hyphen;by&hyphen;side inside a wrapper.

- **Do not** use a single button and try to "split" it. Using two separate buttons is the most accessible and robust implementation.

- JavaScript must be used to manage the `aria&hyphen;expanded` state on the trigger button and the visibility of the menu.

- When the menu is closed, focus must return to the trigger button.

- `Tab`**:** The user tabs to the primary button first. Pressing `Tab` again moves focus to the dropdown trigger.

- **Primary Button:** Pressing `Enter` or `Space` activates the default action.

- **Dropdown Trigger:** Pressing `Enter`, `Space`, or `ArrowDown` opens the menu and places focus on the first menu item.

- **Menu Navigation:** Users navigate the list with `ArrowUp` and `ArrowDown`.

- **Menu Activation:** `Enter` or `Space` selects a menu item.

- `Esc`**:** Closes the menu and returns focus to the dropdown trigger.

- **Group:** The entire component should be wrapped in a container with `role="group"` and an accessible label (e.g., `aria&hyphen;label="Save options"`).

- **Primary Button:** This is a standard `<button>`.

- **Dropdown Trigger:** This is a separate `<button>` with:

- **Menu:** The dropdown list should follow the ARIA menu pattern (`role="menu"`, `role="menuitem"`).

- `aria&hyphen;haspopup="true"` (or `menu`) to indicate it opens a menu.

- `aria&hyphen;expanded="true/false"` to reflect the menu's state.