
# Guidelines

---

A **list** is a component that presents a set of related content items grouped together and arranged vertically. Lists are used to convey hierarchy, importance, or a sequence between items without the structural complexity of a table. 📝

---

## Usage

Use lists to display small amounts of simple, unstructured information in a way that is easy for users to scan and read.


### When to Use

- To present a set of related items or give an overview of alternatives.

- To display simple pieces of information where the complexity of a table is not needed.

### Do's and Don'ts

- **Use clear and concise labels** for each list item.

- **Group related single&hyphen;select options** together in a list format.

- For interactive lists, **consider setting a common default option** as pre&hyphen;selected.

- Use **visual cues** like radio buttons for single&hyphen;select lists to enhance usability.

- **Don't overwhelm users with too many options.** Aim to keep lists to around seven items to respect cognitive load.

- **Don't use checkboxes for single&hyphen;select options.** Use radio buttons instead.

---

## Behavior and UI Guidelines

### Behavior

- **Interactivity**: List items can be interactive (e.g., links or buttons). If they are, they must have a clear **hover state** and provide feedback when selected.

- **Sorting**: The order of items should be logical. It can be sorted alphabetically, numerically, or by importance.

- **Filtering**: If a list is long or complex, any filtering or action controls should be placed directly at the **top of the list**.

- **Collapsible Lists**: Lists can be designed to be collapsible (open/closed) to manage space, especially in a master&hyphen;detail layout.

### UI Guidelines

- Arrange list items logically. If the list is about importance, the default order might be from highest to lowest. For categories, a meaningful order might be alphabetical.

- **Parallelism**: Ensure list items are grammatically parallel. For example, if one item starts with a verb, all items should start with a verb.

- **Active Voice**: For lists of actions, use active voice and start with a strong verb (e.g., "Add user," "Export data").

- **Unordered List (No Bullets)**: For a simple, clean list where the order is not important.

- **Unordered List (With Bullets)**: Use bullets when you need to clearly separate items in a list where sequence is not implied.

- **Ordered List (Numeric)**: Use numbers when the order or sequence of items is important, such as in a set of instructions.

- **Top and bottom padding** should be `16px`.

- A list view with an icon should have a `16px` left margin.

---

## Accessibility

- **Semantic HTML is critical**. Using the correct HTML elements allows screen readers to inform users how many items are in a list and which item they are currently on.

- **Keyboard Interaction**:

---

## Web Specific

- Lists are fundamental HTML elements and are fully supported by all modern web browsers. No specific workarounds or considerations are needed for implementation.

---

## Developer Notes

- **Always use the correct semantic element** for the type of list you are creating. This is the single most important factor for accessibility.

- Do not create "fake" lists using `<div>` elements and hyphens, as this is completely inaccessible to screen reader users.

- **Example of a correct Unordered List:**

```html  
<ul>
  <li>List item one</li>
  <li>List item two</li>
  <li>List item three</li>
</ul>  
```

- **Example of a correct Ordered List:**

```html  
<ol>
  <li>First step</li>
  <li>Second step</li>
  <li>Third step</li>
</ol>  
```

- Use `<ul>` for unordered lists (where sequence doesn't matter).

- Use `<ol>` for ordered lists (where sequence is important).

- Use `<li>` for each individual list item.

- Interactive elements within a list (like links or buttons) must be part of the page's tab order and be focusable.

- These elements can be activated using the `Enter` or `Space` key.