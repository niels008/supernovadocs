
# Guidelines

---

A **card** is a container that displays relevant information on a single topic. It often includes a title, description, image, and interactive elements like buttons. Cards are used to group information into scannable, logical chunks. 🃏

---

## Usage

### 
When to Use

- To present a **summary** of information that can be acted upon via buttons.

- To **group related information** into logical, digestible chunks.

- To create **flexible, grid&hyphen;based layouts**.

- To display **information and associated actions** about a single topic.

---

## Behavior and UI Guidelines

### 
Behavior

- Cards are **non&hyphen;interactive containers** by definition. The card's surface is not clickable.

- All actions, such as viewing details or editing, must be performed using explicit controls like **buttons**.

- **Minimize unnecessary animations** on card elements. Any transitions should be subtle and serve a purpose, not distract the user.

### UI Guidelines

- **Keep it simple:** Limit the content on a card to only the most important information. **Avoid overcrowding** the layout.

- **Add visual hierarchy:** The most critical information should be the most prominent. Use font size, weight, and color to guide the user's eye. The **Title** must be a proper heading element (e.g., `<h2>`, `<h3>`).

- **Use simple language:** Write content that is clear, concise, and easy to understand.

- **Limit inline links:** Avoid placing multiple links within body paragraphs. Prefer using dedicated buttons for actions.

- **Consistency is key:** All cards within a set should follow a **similar pattern and structure** to ensure they are consistent and easy to scan.

- **Differentiate calls to action:** When a card has multiple actions, use primary and secondary button styles to distinguish the most important action from the others.

- **Background Color:** `content/surface/enabled`

- **Border Radius:** `yds&hyphen;radius&hyphen;m`

- **Shadow:** `shadow/default&hyphen;elevation&hyphen;1`

---

## Accessibility

- Since cards are non&hyphen;interactive containers, accessibility focuses on the **content within the card**.

- The card's **title must use a proper heading element** (e.g., `<h2>`, `<h3>`) to maintain a logical document structure for screen reader users.

- All interactive elements (buttons) inside the card must be **keyboard&hyphen;focusable** and have clear, accessible names.

- All images must have appropriate `alt` text.

- The reading order of the content inside the card should be logical.

---

## Web Specific

- Cards are a fundamental building block for **responsive design**. They are typically arranged in a grid on wider screens and stack vertically into a single column on mobile viewports.

- Use modern CSS layout methods like **Flexbox or Grid** to create flexible and robust card layouts.

---

## Developer Notes

- The card container should be a semantic but non&hyphen;interactive element, such as a `<div>` or `<article>`.

- **Do not wrap the entire card in an **`<a>`** tag or attach click events to the main container.** All click events must be handled by the Button components inside the card.

- Build cards as reusable components with slots or props for the `image`, `title`, `description`, and `actions`. The `actions` slot is where Button components should be placed. This structure ensures a clear and accessible separation between content and actions.