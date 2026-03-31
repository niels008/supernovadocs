
# Guidelines

---

**Tables** are used to display, manipulate, and organize large amounts of structured data in rows and columns. They are complex interface elements that can include functionality for sorting, filtering, and performing actions on the data. Tables are ideal for presenting overviews of documents, register posts, or other granular data sets. 📊

---

## Usage

### Do’s

- **To display data for comparison:** Tables make it easy for users to compare attributes across multiple items.

- **To display structured content:** Use tables when each entry has the same set of attributes (columns).

- **To let users interact with data:** Use them when users need to review, enter, edit, or filter granular data sets.

- **To display a growing data set:** They are perfect for lists that will continue to grow, such as user profiles, issue logs, or environments.

### Dont’s

- **For page layout:** Do not use tables to create the design or structure of a page.

- **For simple lists:** For a continuous, vertical index of text or images, use a list component.

- **For single&hyphen;topic content:** If you are displaying content and actions on a single topic, a card is more appropriate.

- **For hierarchical structures:** For displaying hierarchical data, a tree view is a better choice.

---

## Behavior and UI Guidelines

### Configuration and Content

- **Less is More:** To avoid overwhelming users, **limit the display of data columns** to only the necessary information for completing workflow tasks. Configure only the essential functions.

- **Column Order:** **Prioritize columns by importance from left to right**. The most critical identifier for a row should be in the first column.

- **Column Headers:** Use **plain and concise language** for column headers.

- **First Column:** The first column should contain a **unique name or identifier** for the row, making it easy to reference.

---

### Layout and Appearance

- **Sizing:** Tables should take up the **full width of their container**. Avoid making tables excessively wide, as this separates data and harms scannability.

- **Placement:** Place data tables in the main content area. **Avoid putting them in modals** or other small containers where data can feel cramped.

- **Alignment:**

- **Readability:**

---

### Interactions and Functionality

- **Search & Filter:** Any controls that manipulate the table data must be placed **directly above the table**, with an option to **clear all** filters.

- **Row Actions:** Place actions for a specific row (e.g., Edit, Delete) in the **far&hyphen;right column**. These actions should always be visible. For two or more actions, use a **split button**.

- **Pagination:** The pagination component is always placed at the **bottom of the data table**.

- **Large Data Sets:** For tables with many columns or rows that require scrolling:

- **Additional Context:** To show more detailed information without navigating away, use **accordions or forms within a table row** that expand on user click.

---

## Accessibility

- **Table Caption:** Every table **must** use a `<caption>` element to provide a descriptive title. The `<caption>` must be the first child element inside the `<table>` tag.

- **Header Cells:** Use `<th>` for all column and row headers.

---

## Web Specific

- **Responsive Handling:** For smaller viewports, allow the table to overflow its container and enable **horizontal scrolling**. This is preferable to shrinking text or columns to an unreadable size.

- **Left&hyphen;align** text content to ensure readability.

- **Right&hyphen;align** numeric data (especially numbers that need to be compared) so it's easy to see orders of magnitude.

- Use ample **white space** to visually separate data.

- Use **zebra striping** (alternating row colors) to help users track rows across the table.

- **Do not use vertical lines** between columns, as they add visual clutter.

- **Pin the table header** so column titles are always visible.

- **Pin the first column** so the row's unique identifier is always visible.

- Header (`<th>`) cells must be **descriptive and relevant**.

- They **must** have a `scope` attribute (e.g., `<th scope="col">`) to programmatically link headers to their corresponding data cells.

- Header cells **must not** contain other heading elements (like `<h1>`, `<h2>`).