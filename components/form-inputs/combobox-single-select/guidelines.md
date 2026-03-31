
# Guidelines

---

## Definition

A **Combobox** is an input field combined with a dropdown list that allows users to select a value. Users can either type into the field to filter the list or click the dropdown arrow to see all available options.

---

## Usage

### 
When to Use

- Use a Combobox when users need to **select a single value from a long list** that can be easily searched or filtered.

- It's ideal for lists where a single text value is sufficient for identification (e.g., selecting a country, a state, or a user's name).

### Do's and Don'ts

- **Use a clear and concise label** to indicate the component's purpose.

- **Use placeholder text** to give users a hint about the expected selection (e.g., "Search for a country").

- **Show clear error messages** for invalid selections or required fields that are left empty.

- **Keep the list of options manageable.** Even with filtering, an excessively long list can be overwhelming.

- **Don't use it for complex data.** If the user needs more information than just a single text label to make a choice, use a **Combogrid** instead.

---

## Behavior and UI Guidelines

### 
Behavior

- **Filtering:** Typing in the input field filters the results in the dropdown list in real&hyphen;time.

- **Selection:** Users can select an item by clicking on it or by navigating the list with arrow keys and pressing **Enter**.

- **Value Display:** After selection, the dropdown list closes, and the input field is populated with the selected value.

- **States:** The component must have clear visual styles for all states, including **default, hover, focus, disabled, and read&hyphen;only**.

### UI Guidelines

- **Label:** Every combobox must have a clear, visible label positioned above the field.

- **Required Fields:** Mark required fields with an asterisk (`&ast;`).

- **Placeholder and Helper Text:** Use placeholder text for a short hint. Use optional helper text below the input for more detailed guidance.

- **Error Messages:** Display a clear and helpful error message below the field when validation fails.

---

## Accessibility

- **Label Association:** The `label` must be programmatically associated with the input field using the `for` and `id` attributes.

- **Helper Text & Errors:** Use `aria&hyphen;describedby` to link the input field to its helper text or error message.

- **ARIA Roles & Attributes:**

---

## Web Specific

- **Desktop:** The dropdown list appears directly below the input field, overlaying the content beneath it.

- **Mobile:** To provide a better user experience on small screens, the combobox should open in a **full&hyphen;screen modal or a separate page**, allowing ample space for the list and filter field.

---

## Developer Notes

- **State Management:** The component's state (especially `aria&hyphen;expanded` and `aria&hyphen;activedescendant`) must be carefully managed with JavaScript.

- **Keyboard Navigation:** Full keyboard support is required:

- **Filtering Logic:** The filtering logic should be efficient to handle large datasets without slowing down the user's typing experience.

- The container element should have `role="combobox"`.

- The input should have `aria&hyphen;autocomplete="list"` and `aria&hyphen;expanded="true/false"`.

- The dropdown list container must have `role="listbox"`.

- Each option in the list must have `role="option"`.

- Use `aria&hyphen;activedescendant` on the input to point to the currently focused `option` in the list.

- `ArrowDown`: Opens the list or moves focus to the first item.

- `ArrowUp`/`ArrowDown`: Navigates through the options.

- `Enter`: Selects the focused option and closes the list.

- `Escape`: Closes the list without making a selection.