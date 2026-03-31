
# Guidelines

---

An **Inline Link** is a text&hyphen;based hyperlink that is embedded directly within a block of text, such as a paragraph or a list item. It allows users to navigate to a different page or resource that is relevant to the context of the text they are reading. 🔗

---

## Usage

Use an inline link to provide a direct path to supplementary information, a related page, or an external source without interrupting the user's reading flow with a button.


### Do's and Don'ts

- **Use clear and descriptive anchor text.** The link text itself should clearly describe the destination (e.g., "Read our accessibility guidelines").

- **Keep text concise** and relevant to the linked content.

- **It is recommended to underline the link** to make it visually distinct from the surrounding text.

- **Avoid generic terms like "click here" or "read more."** This is bad for accessibility as it gives screen reader users no context when tabbing between links.

---

## Behavior and UI Guidelines

### Behavior

- **Interaction:** Clicking the link navigates the user to the new page or resource.

- **States:** The link must have distinct visual states for:

### UI Guidelines

- **Underline:** Links should be underlined by default to be immediately identifiable.

- **Color:** The link's color must be distinct from the body text and have sufficient contrast.

---

## Accessibility

### Name, Role, State

- **Accessible Name:** This is the most important rule. The link's text **must** be clear and descriptive, making sense on its own. The name must clearly reflect its purpose.

- **Role:** By using the native `<a>` element, the `link`** role** is automatically applied, correctly identifying the element to assistive technologies.

### Keyboard Interaction

- **Focus:** Users must be able to navigate to the link using the `Tab` key.

- **Activation:** Users must be able to activate the link by pressing the `Enter` key.

- **Focus Visible:** You must provide a clear and visible focus state (e.g., a "focus ring"). Do not disable the `outline` property in CSS without providing an equivalent alternative.

### Screen Reader Interaction

- **Desktop:** Users will hear the link's accessible name (e.g., "Read our accessibility guidelines, link") and can press `Enter` to activate it.

- **Mobile (TalkBack/VoiceOver):**

---

## Web Specific

- An inline link is not a special component; it is the default, native behavior of the HTML anchor (`<a>`) element.

- It is crucial to ensure it navigates to a new resource (even an on&hyphen;page anchor like `&num;section`) and is not used for on&hyphen;page actions.

---

## Developer Notes

- **Always use the **`<a>`** (anchor) element with a valid **`href`** attribute.**

- If a link opens in a new tab (which should be done sparingly), you must:

- **Example (Good):**

```html  
<p>
  Before you get started, please review our 
  <a href="/guides/style-guide">style guide</a>.
</p>  
```

- **Example (New Tab &hyphen; Accessible):**

```html  
<p>
  You can learn more at the 
  <a href="httpsStorage://www.w3.org/WAI/" target="_blank" rel="noopener noreferrer"> Web Accessibility Initiative 
    <span class="visually-hidden">(opens in a new tab)</span> 
    </a>. 
</p>  
```

- **Example (Bad):**

```html  
<p>
  To learn about accessibility, 
  <a href="/guides/accessibility">click here</a>.
</p>  
```

- **Default:** Underlined and a different color (typically blue) from the surrounding text.

- **Hover:** A visual change, such as a brighter color or heavier underline.

- **Focus:** A clear, visible outline (e.g., a "focus ring") so keyboard users know where they are.

- **Visited:** (Optional) A different color (typically purple) to show the user they have already followed this link.

- **Why:** Screen reader users often navigate by listing all links. "Read our accessibility guidelines" provides context; "click here" does not.

- **Bad:** `To read more, <a href="...">click here</a>.`

- **Good:** `Read our full <a href="...">accessibility guidelines</a>.`

- **Navigate:** Users will **Swipe** to move focus to the link.

- **Activate:** Users will **Double&hyphen;tap** anywhere on the screen to activate the focused link.

1. Use `target="&lowbar;blank"`.

1. Include `rel="noopener noreferrer"` for security.

1. Add a (visually hidden) `<span>` to warn screen reader users.