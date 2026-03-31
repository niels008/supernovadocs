
# Guidelines

---

## Definition

A **modal** (or dialog) is a window that overlays the primary page content to reveal critical information or request a user response. It temporarily disables the main content, requiring the user to interact with the modal before they can return to the application's main view. 💬

---

## Usage

Modals should be used sparingly and purposefully, as they interrupt the user's workflow.


### Do's and Don'ts

- **For single, focused tasks:** Use a modal when the user needs to complete a self&hyphen;contained task without losing the context of the main page.

- **To reveal critical information:** Display important system messages or information that the user must acknowledge.

- **To require a user response:** Use when the system needs a decision from the user to proceed.

- **To confirm destructive actions:** A modal is essential for confirming actions that are non&hyphen;revertible, such as "Delete item" or "Permanently remove user."

### ❌ Don't

- **If content can be displayed inline:** For supplementary information that doesn't need to block the user, use non&hyphen;modal elements like **popovers**, **accordions**, or **drawers**.

- **For brief, auto&hyphen;expiring feedback:** For simple success confirmations, use a **toast** instead.

- **For large amounts of content:** If the content is complex or long, take the user to a **dedicated page** to provide the necessary space.

- **If a non&hyphen;blocking alternative exists:** Consider non&hyphen;modal dialogs or "undo" patterns that allow the user to continue their task without interruption.

---

## Behavior and UI Guidelines

### 
Behavior

- **Layering and Focus:** A modal opens on top of all other content with a semi&hyphen;transparent backdrop. Keyboard focus is **trapped** within the modal while it is open.

- **Positioning:** It is always centered horizontally and scales down responsively on narrower viewports.

- **Initial Focus:** When a modal opens, focus should be placed on the **modal title** to provide immediate context for screen reader users.

- **Dismissal:** A modal can be dismissed in multiple ways:

- **Focus Return:** When the modal is dismissed, focus must return to the element that originally triggered it.

### Animation

- **Modal Transition (Slide Up/Down):** The panel should slide into view with the following properties:

- **Backdrop Overlay:** The background overlay should fade in smoothly:

### UI Guidelines & Structure

- **Header:** Contains a short, descriptive **Title** (either a question or a phrase) and the **Close icon (**`X`**)**.

- **Body:** The content should be clear, concise, and unambiguous. Explain what you are asking the user to do in a straightforward tone.

- **Footer (Action Bar):**

- **Backdrop:** A semi&hyphen;transparent overlay that covers the page content, indicating that the background is inactive.

---

## Accessibility

- **Role:** The modal container must have `role="dialog"` to identify it as a dialog window to assistive technologies.

- **Labeling:** The modal must be labeled using `aria&hyphen;labelledby` (pointing to the ID of the modal title) or `aria&hyphen;label` (if no visible title is present).

- **Initial Focus:** It's recommended to place initial focus on the modal title (`<h2 tabindex="&hyphen;1">`) and reference it with `aria&hyphen;labelledby`. This prevents screen readers from missing important context by immediately focusing on an interactive element.

- **Focus Trapping:** While the modal is open, users must not be able to interact with or `Tab` to any content behind it.

- **WAI&hyphen;ARIA:** For more detailed implementation, refer to the [WAI&hyphen;ARIA Dialog (Modal) authoring practices](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

---

## Web Specific

- **Preventing Background Scroll:** When a modal is open, the `<body>` of the page should have `overflow: hidden` applied to prevent the user from scrolling the underlying content.

- **Responsive Design:** The modal's height is determined by its content. On mobile devices or smaller viewports, if the content exceeds the screen height, the modal's body should become scrollable while the header and footer remain fixed.

---

## Developer Notes

- **Animation Performance:** For smoother animations, it is highly recommended to use the CSS `translate3d()` function for the panel transitions.

- **ARIA Attributes:** The following attributes are critical for an accessible modal:

- **Event Handling:** JavaScript is required to manage the modal's open/closed state, handle the `Esc` key press for dismissal, and manage focus trapping and return.

- **State Management:** The visibility of the modal should be controlled by a state variable (e.g., `isOpen`). Do not rely on CSS `display` properties alone.

- Clicking the **Close icon (**`X`**)** in the header.

- Clicking a **Cancel** or other dismissive action button.

- Pressing the **Esc** key.

- `animation&hyphen;duration: 0.2s`

- `animation&hyphen;timing&hyphen;function: cubic&hyphen;bezier(0.4, 0.0, 0.2, 1)`

- **Note:** Incoming dialogs should only start their transition after the previous dialog is completely out of the viewport.

- It animates from `rgba($primary&hyphen;neutral, 0.0)` to `rgba($primary&hyphen;neutral, 0.5)`.

- `animation&hyphen;duration: 0.2s`

- `animation&hyphen;timing&hyphen;function: linear`

- Contains the action buttons. There should be **no fewer than 1 and no more than 3** actions.

- Action labels must be specific and clearly state what will happen (e.g., use "Delete Post" instead of "OK").

- `role="dialog"` on the modal container.

- `aria&hyphen;modal="true"` to indicate that content outside the dialog is inert.

- `aria&hyphen;labelledby="ID&lowbar;of&lowbar;modal&lowbar;title"` on the modal container to associate it with its title.