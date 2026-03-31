
# Guidelines

---

A **toast** is a modeless, unobtrusive message used to display a brief, auto&hyphen;expiring notification. This transient message appears to provide feedback, then fades away automatically without requiring user interaction. The name "toast" comes from the way it "pops up" on the screen, similar to toast from a toaster, assuring the user that an action was successful. 

---

## Usage

Use a toast component for **non&hyphen;intrusive feedback** about a successful action. Its purpose is to provide a short&hyphen;lived, positive affirmation that is not intended for deep scrutiny or critical user response.


- **Use only for non&hyphen;critical messaging:** Toasts are for positive, successful feedback, not for errors or warnings that require action.

- **Use clear and concise language:** The message should be immediately understandable at a glance.

- **Use appropriate visual cues:** Always include a success icon alongside the text to provide quick visual context.

- **Provide sufficient reading time:** The auto&hyphen;dismiss timer is set to ensure most users can read the message before it disappears.

- **Don't use for confirmation or critical alerts:** For choices that need user confirmation (e.g., "Are you sure you want to send payment?"), use a **Dialog** instead.

- **Don't use for time&hyphen;sensitive actions:** A toast should not contain interactive elements like an "Undo" button. Use a **Snackbar** for that pattern.

- **Don't overload the user:** Displaying an excessive number of toasts in a short period is disruptive and should be avoided.

- **Don't block important UI elements:** The toast's positioning is intentionally designed to be out of the way of primary navigation and content.

---

## Behavior

- **Layering:** The toast appears above all other screen content, ensuring it is visible but not blocking interaction with the UI below.

- **Positioning:** It is always horizontally centered on the screen. The vertical position changes based on the viewport (see Web Specific section).

- **Timing:** The toast automatically begins to fade out after **2500ms** (2.5 seconds) and is completely gone after **5000ms** (5 seconds).

- **Interaction:** If the user hovers over or clicks on the toast, the auto&hyphen;dismiss timer is reset, keeping the message visible for longer.

---

## UI Guidelines

### 
Text Content

A toast message consists of a **Title** (bold) and **Content** (regular weight).

- **Writing Convention:** All success toasts must begin with the standardized title:

- **Character Limits:** To ensure the message fits on a single line and remains readable, adhere to the following approximate character counts:

---

## Accessibility

- **Critical Information:** Avoid using a toast for critical alerts. Its auto&hyphen;expiring nature makes it difficult for users with various disabilities to read the entire message in time. This aligns with WCAG 2.0 success criterion **2.2.3 (AAA)**.

- **Conveying Meaning:** Do not use color as the only way to convey success. The inclusion of the "Success!" text and an icon ensures the message is understood by all users.

- **Sparing Use:** Toasts should be used sparingly. Too many notifications can be disorienting, especially for users with cognitive disabilities.

- **Optional Controls:** Consider providing a means to turn off nonessential alerts to comply with WCAG 2.0 success criterion **2.2.4 (AAA)**.

### Screen Reader Content

When writing toast messages, consider how they will be read aloud:

- Write out full dates (e.g., `December 1, 2025` instead of `12/1/2025`).

- Avoid non&hyphen;text symbols like `/` and `+`.

- Use the word "to" instead of a dash (`–`) when describing a range.

---

## Web Specific

The vertical placement of the toast is responsive to the viewport size.

- **📱 Mobile:** The toast is positioned** from the bottom** of the viewport.

- **💻 Desktop:** The toast is positioned **120px from the top** of the viewport. This ensures it appears **8px** below the sub&hyphen;header and does not overlap the main Youforce header.

---

## Developer Notes

- **ARIA Role:** The toast container must include the `role="alert"` attribute. This makes it a live region that screen readers will announce automatically.

- **Visibility:** When a toast is not active, it should be removed from the DOM or hidden with `display: none;` or `aria&hyphen;hidden="true"` to prevent screen readers from discovering it.

- **Browser + Screen Reader Quirks:** Screen reader implementations of `role="alert"` vary significantly and require thorough testing across different browser and screen reader combinations.

- **Exception:** Dismissible toasts (which include a close button) do not reset the countdown on interaction.

- **EN:** `Success!` or `Done!`

- **NL:** `Gelukt!`

- **Title only:** &tilde;40 characters

- **Content only:** &tilde;47 characters

- **Evenly split Title and Content:** &tilde;41 characters total

- **NVDA Delay:** Use a `setTimeout` to delay rendering the toast by a fraction of a second. This gives NVDA enough time to "catch" the DOM change and announce it reliably.

- **NVDA Double Announcement:** Be aware that NVDA may announce an alert twice if it appears while an input has focus.

- **VoiceOver Focus Issue:** VoiceOver may fail to read an alert if an input element is in focus when the toast appears.

- `aria&hyphen;describedby`**:** An element referenced by `aria&hyphen;describedby` cannot itself use `role="alert"`.