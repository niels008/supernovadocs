
# Accessibility

---

Ensuring buttons are accessible is critical, as they are the primary way users perform actions. This involves making them usable for people with visual, motor, and cognitive disabilities.


### Keyboard Interaction

All buttons **must** be fully operable with a keyboard.

- **Focus:** Users must be able to navigate to the button using the `Tab` key (and `Shift + Tab` to go backward).

- **Activation:** Users must be able to activate the button by pressing the `Enter` or `Space` key.

- **Disabled Buttons:** A button with the `disabled` attribute will be automatically skipped in the keyboard's tab order. This is the correct behavior.

### Accessible Name

A button **must** have an "accessible name" so a screen reader can announce its purpose. This name is sourced in a specific order:

For a standard button, the text inside it (e.g., "Save") automatically becomes its accessible name. This is the clearest and most preferred method.

**Good:** `<button>Save</button>`

**Icon&hyphen;Only Buttons (Critical):** An icon button has no visible text. You **must** provide an accessible name using `aria&hyphen;label`.

**Good:** `<button aria&hyphen;label="Edit item"><svg>...</svg></button>`

**Bad (Inaccessible):** `<button><svg>...</svg></button>`

When a button has both an icon and visible text, the text provides the accessible name. The icon should be hidden from screen readers to avoid redundant announcements

**Good: ** `<button><span>Save</span><svg aria&hyphen;hidden="true">...</svg></button>`

### Focus Visibility

A clear and visible focus state **must** be present when a user tabs to a button. This is usually a high&hyphen;contrast outline or ring around the button. Never remove or suppress this visual outline in your CSS without providing an equally clear alternative.


### Color Contrast

The text label (and any meaningful icon) inside a button must have a minimum color contrast ratio of **4.5:1** against the button's background color to be readable for users with low vision.


### Use the Correct Element

Always use the native `<button>` element for actions on the current page. It has all the necessary accessibility features built&hyphen;in (keyboard events, ARIA role).

- Use `<button>` for actions (e.g., "Submit form," "Open modal," "Delete").

- Use `<a>` (link) for navigation (e.g., "Go to dashboard," "Read more"). If you make a link *look* like a button, it should still behave like a link (navigates) and be an `<a>` tag.