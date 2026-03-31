
# Guidelines

---

A **Stepper** is a navigation component that guides users through a process by breaking it down into a sequence of logical, numbered steps. It provides a clear overview of the entire process, shows the user's current position, and indicates their progress.

---

## Usage

Use a stepper for any multi&hyphen;step task where the user needs to submit information in a specific order, such as a checkout flow, a setup wizard, or a complex application form.


### Do's and Don'ts

- **Clearly indicate steps and progress.** The stepper should visually distinguish between past, current, and future steps.

- **Use simple language** for step labels. Keep them short, clear, and easy to understand (e.g., "Shipping," "Payment," "Review").

- **Allow users to navigate between steps** freely, especially to go back and correct information.

- **Avoid overwhelming users.** Don't put too much information or too many form fields into a single step. Keep each step focused on one task.

- **Don't skip user confirmation for critical actions.** The final step should always be a clear review or confirmation before submission.

---

## Behavior and UI Guidelines

### Behavior

- **Progression:** Users move between steps using "Next" and "Back" buttons, which are typically placed below the step's content.

- **State:** The stepper must visually communicate three states for each step:

- **Navigation:** While users can freely go "Back" to a completed step to make changes, they should generally not be allowed to jump forward, skipping steps.

### UI Guidelines

- **Labels:** Each step must have a short, descriptive text label.

- **Position:** The stepper is almost always placed in a prominent, consistent location at the top of the content area.

- **Feedback:** Provide clear validation and error messages before allowing the user to proceed to the next step.

---

## Accessibility

- **Landmark:** The entire stepper component should be wrapped in a `<nav>` element with an `aria&hyphen;label` (e.g., `aria&hyphen;label="Process steps"`) to identify it as a navigation region.

- **List Structure:** The steps themselves **must** be structured as an **ordered list (**`<ol>`**)** because they represent a required sequence.

- **Current Step:** The link or text for the current step **must** have the `aria&hyphen;current="step"` attribute. This is the most important ARIA attribute for a stepper, as it tells screen reader users where they are in the process.

- **Keyboard Interaction:** All interactive elements (past steps that are links, "Next"/"Back" buttons) must be keyboard&hyphen;focusable and operable.

---

## Web Specific

- **Desktop:** Steppers are typically displayed as a horizontal bar with step numbers and labels.

- **Mobile:** On smaller viewports, the stepper may need to adapt. Common patterns include:

---

## Developer Notes

- **Semantic HTML is mandatory.** Do not build a stepper out of `<div>` elements. The `<nav>`, `<ol>`, `<li>` structure is essential for accessibility.

- **State Management:** JavaScript is required to update the state of the steps and to programmatically move the `aria&hyphen;current="step"` attribute as the user progresses.

- **Completed:** Indicates a step the user has finished.

- **Current:** The step the user is actively working on.

- **Upcoming:** Steps that have not yet been reached.

- Showing only the numbers, with the text label for the current step.

- A simplified "Step 1 of 3" text.

- Switching to a vertical stepper layout.