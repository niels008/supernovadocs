
# Guidelines

---

A **Search Field** offers users a way to explore a website or application using keywords. It can serve as the primary means of discovering content or act as a filter to help users find specific information within a page or component. 🔍

---

## Usage

### 
When to Use

- To help users **find data efficiently** within a complex or large data set.

- At a **global level** for searching an entire site or application.

- At a **page level** for filtering content on one specific page.

- At a **component level** for searching or filtering data within a component, like a data table.

### When Not to Use

- Do not use when there is a **small or limited amount of data** that is easy to browse.

- Do not use when the information is simple and can be **found easily within one view**.

---

## Behavior and UI Guidelines

### 
Behavior

- **Submission**: Users press the `Enter` key to submit their query.

- **Clearing**: Users can clear the input by pressing the `Esc` key. Once a user starts typing, a **clear icon (**`x`**)** appears, which also removes the text when clicked.

### UI Guidelines

- It's common practice to place a **global search field at the top right** of the page, as this is where users expect to find it.

- Page&hyphen;level or component&hyphen;level search fields should be positioned directly above the content they filter.

- Search fields come in two primary sizes:

- The search field should always include placeholder text to act as an internal label and prompt.

- The default text is **"Search"**, but you can customize it for more specific contexts (e.g., "Search by name" or "Search issues").

---

## Accessibility

- **Keyboard Interaction**:

- **Labeling**: Every search input must have a programmatically associated `<label>`. If a visible label is not used, a visually hidden label is required, so screen reader users understand the input's purpose. The placeholder text is **not** a substitute for a proper label.

- **ARIA Roles**: The search field and its button should be wrapped in a container with `role="search"` to identify it as a search landmark for assistive technologies.

---

## Web Specific

- Use the semantic HTML element `<input type="search">`. This often provides browsers with native styling and functionality, such as a default clear button.

- The component's height should be responsive, adapting between the `48px` mobile size and the `32px` desktop size based on the viewport.

---

## Developer Notes

- **Semantic Structure**: Always wrap the search field in a `<form>` element with `role="search"`. Use a `<label>` for accessibility, even if it needs to be visually hidden.

- **Label Association**: To programmatically link the label to the input, the `for` attribute of the `<label>` must match the `id` of the `<input>`.

- **Clear Button**: The clear button (`x`) should have an `aria&hyphen;label` to describe its function, for example, `aria&hyphen;label="Clear search"`.

- **Example Implementation:**

```html  
<form role="search" class="search-form">   
    <label for="search-input" class="visually-hidden">Search</label>   
    <input type="search" id="search-input" placeholder="Search...">   
    <button type="submit">Search</button> 
</form>   
```

- **Small (32px):** Primarily used for **desktop**.

- **Large (48px):** Primarily used for **mobile** to ensure an adequate tap target size.

- The search input must be included in the page's tab order.

- The clear icon (`x`) must also be focusable and can be activated with the `Space` or `Enter` key.