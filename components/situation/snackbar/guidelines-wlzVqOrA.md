
# Guidelines

---

A **snackbar** provides brief, low&hyphen;priority feedback on an action a user has performed. It appears temporarily as a non&hyphen;interruptive message, typically at the bottom of the screen. Unlike a toast, a snackbar can include a single, optional action, most commonly "Undo." It informs the user of a process and allows them to reverse it if needed.

---

## Usage

Use a snackbar to confirm a user&hyphen;initiated action and offer a simple way to revert it. It provides reassurance without interrupting the user's workflow.


- **Use for user&hyphen;initiated actions:** A snackbar should always appear as a direct result of something the user did (e.g., deleting an item, sending a message).

- **Keep the message concise:** Use a short, scannable phrase that clearly states what happened.

- **Include a single, simple action:** The most common action is "Undo." Other simple actions like "Retry" are also acceptable.

- **Ensure it's non&hyphen;interruptive:** The user should be able to ignore the snackbar and continue interacting with the page.

- **Don't use for critical errors or warnings:** For urgent information that requires a user's decision, use a **Dialog** instead.

- **Don't use for simple success messages:** If no action is needed (like "Profile saved"), use a **Toast**. The snackbar's main value is its interactive element.

- **Don't stack them:** Only one snackbar should be visible at a time. If a new action is performed, the new snackbar should replace the current one.

- **Don't overload it with information or actions:** A snackbar is not a menu. Stick to one brief message and one simple action.

---

## Behavior

- **Layering and Positioning:** The snackbar appears on top of other UI elements. It remains on screen even when the user scrolls.

- **Timing:** It stays on screen for a moderate amount of time (typically 4&hyphen;10 seconds), giving the user enough time to read it and react.

- **Dismissal:** The snackbar can be dismissed in several ways:

- **Interaction:** The timeout timer should pause if the user is hovering over the snackbar with their mouse.

---

## UI Guidelines

- **Text:** The descriptive text should be a single, short sentence.

- **Action:** The action text should be a brief, capitalized verb (e.g., UNDO, RETRY).

- **Layout:** The message text is aligned to the left, and the action button is aligned to the right. This clear separation makes it easy to scan.

- **Visuals:** Snackbars typically do not contain icons, as the focus is on the text and the action.

---

## Accessibility

- **ARIA Role:** Use `role="status"` to ensure screen readers announce the snackbar's message politely, without interrupting the user's current task.

- **Focus Management:** The snackbar should **not** steal keyboard focus when it appears. However, the action button inside it must be focusable, so keyboard users can reach it.

- **Timeout:** The timeout must be long enough for users to notice and read the message. Pausing the timer on hover is crucial for users who need more time. This aligns with WCAG 2.2.1 (Timing Adjustable).

- **Color Contrast:** Ensure the text and action button have sufficient contrast against the snackbar's background to be easily readable.

---

## Web Specific

- **📱 Mobile:** The snackbar is positioned at the **bottom of the screen**. It can be full&hyphen;width or have slight margins. On touch devices, it should be dismissible via a swipe gesture.

- **💻 Desktop:** The snackbar appears in a corner of the viewport, typically the **bottom&hyphen;left**. This keeps it out of the way of the main content while remaining in the user's peripheral vision.

---

## Developer Notes

- **Queueing System:** Implement a queue to manage multiple snackbar triggers. If several actions occur in quick succession, the snackbars should be displayed one at a time, not all at once.

- **Component API:** The component should accept props for the `message`, `actionText`, and an `onAction` callback function that executes when the user clicks the action button.

- **Dismissal Logic:** Ensure all dismissal methods (timeout, user action, swipe, programmatic) are implemented and properly clear the snackbar from the queue and the view.

- **Testing:** Test thoroughly across different browsers and screen readers to ensure consistent behavior and announcements.

- It disappears automatically after the timeout.

- The user can perform the action (e.g., click "Undo").

- The user can dismiss it manually (e.g., by swiping it away on mobile).

- A new snackbar appears, replacing the old one.