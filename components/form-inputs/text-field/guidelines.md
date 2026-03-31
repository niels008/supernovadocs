
# Guidelines

---

## Definition

A **Text Field** is a basic input control that enables users to enter and edit free&hyphen;form text data. The input can be a single line for short content, such as a name, or multiple lines for longer content, like a description.

---

## Usage

### 
When to Use

- To allow a user to input **unique information** that cannot be predicted (e.g., a name or a search query).

- When a user needs to input **memorable data** that can be entered more quickly with a keyboard than by selecting from a list.

### When Not to Use

- If a user can **only enter an option from a predefined list**. In this case, avoid a free&hyphen;form text field and use a more constrained control like a **Dropdown**, **Select**, or **Radio button group**.

### Do's and Don'ts

- **Use clear and concise labels** to describe the expected input.

- **Use placeholder text** for additional context or examples that disappear when the user starts typing.

- **Display clear error messages** near the field to help users correct their input easily.

- **Resize text fields** based on the expected length of the input.

- **Don't neglect feedback.** Let users know if their input was accepted or rejected through clear validation states.

---

## Behavior and UI Guidelines

### 
Behavior

- **Focus:** On focus, users can type directly into the input. Any existing text is highlighted and will be replaced when the user begins typing.

- **Keyboard Interaction:** Users can navigate to, from, and within text fields using standard keyboard commands (e.g., `Tab`, arrow keys).

### UI Guidelines

- Use a **single&hyphen;line** text input for short&hyphen;form data. The height is fixed: **32px for mobile** and **40px for desktop**.

- Size the input's **width** according to the expected content, adding an **additional 30%** to accommodate variations.

- For longer content, use a **multi&hyphen;line** text area.

- Place text boxes in a logical order that follows a user's expected workflow. The most important fields should come first.

- **Read&hyphen;only:** Use this state when a component's data is visible but not editable. The data is still read by screen readers and submitted with a form. Do not change the visual appearance from the default state.

- **Disabled:** Use this state to make an input non&hyphen;interactive. The label should also be disabled. Disabled inputs are ignored by screen readers and are not submitted with a form.

- Validation errors (like leaving a required field blank) should be displayed **after the user moves focus away** from the field.

- Clearly mark the field as having an error, and display a helpful, descriptive error message nearby.

- **Label:** Every text field must have a visible **label**. Use sentence&hyphen;case capitalization and keep the text short and concise. Do not use color as the only way to convey information.

- **Placeholder Text:** This provides an optional hint or example of what to enter. It disappears as soon as the user starts typing and **should not be used as a replacement for a label**.

- **Required Fields:** Mark required fields with an **asterisk (**`&ast;`**)** on the label.

- If a user's content is unexpectedly long for a single&hyphen;line input, the text should scroll horizontally. The cursor should move with the text to remain visible.

---

## Accessibility

- **Label Association:** The most critical accessibility requirement is to programmatically associate the `<label>` with its `<input>` element. This ensures that screen readers announce the label when the user focuses on the input.

- **State Communication:** Use `aria&hyphen;disabled="true"` for disabled fields. Read&hyphen;only fields should use the `readonly` attribute.

- **Error Feedback:** When an error occurs, the error message must be programmatically linked to the input using `aria&hyphen;describedby`. The input should also have `aria&hyphen;invalid="true"`.

---

## Web Specific

- The component's height and styling should adapt based on the viewport, switching between the 32px mobile height and the 40px desktop height.

- Use the appropriate `type` attribute on the `<input>` element (e.g., `type="email"`, `type="password"`, `type="number"`) to trigger the correct virtual keyboard on mobile devices and enable browser&hyphen;level validation.

---

## Developer Notes

- To associate a label with an input, the `for` attribute of the `<label>` must match the `id` of the `<input>`.

```html  
<label for="user-name">Name</label> 
<input type="text" id="user-name" />   
```

- For error states, dynamically add `aria&hyphen;invalid="true"` to the input and link the error message element via `aria&hyphen;describedby`.

```html  
<label for="user-email">Email*</label>
<input type="email" id="user-email" aria-invalid="true" aria-describedby="email-error" />
<div id="email-error" class="error-message">Enter a valid email address.</div>  
```