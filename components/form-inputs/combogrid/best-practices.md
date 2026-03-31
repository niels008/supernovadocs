
# Best practices

---

## Definition

A **Combogrid** is an advanced combobox. It consists of an input field that, when activated, displays a **dropdown data grid (table)** with multiple columns. This allows users to see additional, related information to help them make a more informed selection.

---

## Usage

### 
When to Use

- Use a Combogrid when users need to select a value, but require **additional context from other data points** to make the right choice.

- **Example**: When selecting an employee, a combogrid can show their **Name**, **Employee ID**, and **Department**, which is much clearer than a simple list of names.

- Use the **multi&hyphen;select variant** when the user needs to choose several items from the grid.

### Do's and Don'ts

- **Use clear and concise column headings** so users can quickly understand the data.

- **Provide a search/filter capability** so users can easily narrow down the options.

- **Support sorting** by relevant columns if the grid contains a large amount of data.

- **Use placeholder text** or instructions to guide the user when no selection has been made.

- **Show clear error messages** and validation feedback for any invalid actions.

- **Keep grid rows readable**; avoid packing too much content into each row.

- **Don’t overload the grid with too many columns**—only include the essential information that helps the user make a choice.

- **Avoid making rows too tall or cramming content** so small that it becomes hard to read.

- **Don’t force users to scroll horizontally** without freezing key identifier columns (like the name) for context.

- **Don’t allow unlimited options** without enabling filtering or pagination to manage the data.

---

## Behavior and UI Guidelines

### 
Behavior

- **Filtering**: Typing in the input field filters the rows in the dropdown grid in real&hyphen;time.

- **Sorting**: If the dataset is large, users should be able to sort the grid by clicking on relevant column headers.

- **Selection**: Users can select a row by clicking on it or by navigating the grid with arrow keys and pressing **Enter**.

- **Value Display**: After selection, the dropdown grid closes, and the input field is populated with the primary value from the selected row (e.g., the employee's name).

- **States**: The component must have clear visual styles for all states, including **default, hover, focus, disabled, and read&hyphen;only**.

### UI Guidelines

- **Label**: Every combogrid must have a clear, visible label positioned above the field.

- **Required Fields**: Mark required fields with an asterisk (`&ast;`).

- **Placeholder and Helper Text**: Use placeholder text for a short hint (e.g., "Search by name or ID"). Use optional helper text below the input for more detailed guidance.

- **Grid Column Headers**: The dropdown grid **must** have clear, descriptive column headers.

- **Primary Column**: The most important column (the one used to populate the input) should be the first column.

---

## Accessibility

- **Label Association**: The `label` must be programmatically associated with the input field using the `for` and `id` attributes.

- **Helper Text & Errors**: Use `aria&hyphen;describedby` to link the input field to its helper text or error message.

- **ARIA Roles & Attributes**:

---

## Web Specific

- **Desktop**: The dropdown grid appears directly below the input field. If horizontal scrolling is necessary, the column headers and the primary identifier column should remain fixed or "frozen."

- **Mobile**: To provide a better user experience, the combogrid **must open in a full&hyphen;screen modal or a separate page**. This is the only way to provide enough space for the multi&hyphen;column grid to be readable.

---

## Developer Notes

- **State Management**: The component's state (especially `aria&hyphen;expanded` and `aria&hyphen;activedescendant`) must be carefully managed with JavaScript.

- **Keyboard Navigation**: Keyboard support for a grid is complex. In addition to `ArrowUp`/`ArrowDown` (for rows), `Enter`, and `Escape`, you may need to implement `ArrowLeft`/`ArrowRight` if you allow navigation between cells.

- **Grid ARIA Implementation**: A `role="grid"` is a complex ARIA widget. Pay close attention to the relationship between the container (`grid`), rows (`row`), and cells (`gridcell` or `columnheader`).

- **Performance**: The filtering, sorting, and pagination logic must be efficient enough to handle large datasets without slowing down the user's experience.

- The container element should have `role="combobox"`.

- The input should have `aria&hyphen;autocomplete="list"` and `aria&hyphen;expanded="true/false"`.

- The dropdown grid container must have `role="grid"`.

- Grid rows should have `role="row"` and cells `role="gridcell"`.

- Use `aria&hyphen;activedescendant` on the input to point to the currently focused `row` in the grid.