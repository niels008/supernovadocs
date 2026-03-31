
# Guidelines

---

**Spinners** are animated indicators used to show that the system is busy with a process like loading, saving, or processing. They provide visual feedback that the application is working when the result isn't immediate, assuring the user that the system has not frozen. ⏳
The **"Load more"** pattern is a user&hyphen;initiated method for loading additional items into a long list, often used in conjunction with lazy&hyphen;loading.

---

## Usage

### 
When to Use a Full&hyphen;Page Spinner

- Use the main, full&hyphen;page spinner when a user action triggers a process that blocks the entire view or form.

- Common examples include initial page loads, submitting a form, saving significant changes, or processing a large request.

### When to Use "Load More"

- Use this pattern for long lists of content where loading all items at once would be slow and unnecessary.

- It allows the user to decide if they want to view more content, improving initial page performance.

---

## Behavior and UI Guidelines

### 
Spinner Behavior

- The spinner should only appear after a **1&hyphen;second delay**. This prevents a distracting "flash" for fast operations.

- If the loading process is slow and takes more than **6&hyphen;10 seconds**, the spinner should be replaced with an error message to inform the user of a problem.

### Spinner UI Guidelines

- For a full page or form, use a **48px spinner**.

- It must be positioned in the **horizontal and vertical center** of the loading area.

- Do not add extra text like "Loading..." next to the main spinner; the animation itself communicates the status.

### "Load More" Behavior

- On initial page load, display a set number of items (e.g., 10&hyphen;20).

- As the user scrolls, **lazy&hyphen;load** the next batch of items automatically.

- After a certain threshold of items has been loaded, stop lazy&hyphen;loading and display a **"Load more" button**.

- Beneath the "Load more" button, include a link to easily **go back to the top** of the list.

---

## Accessibility

- **Announce Status Changes**: The primary goal is to inform assistive technology users that a process has started and when it has finished.

- **Live Regions**: Use `aria&hyphen;live="assertive"` on a container to immediately announce a loading status to screen readers. This container should include the spinner's accessible name.

- **Accessible Name**: The spinner's SVG image should have a `<title>` element (e.g., `<title>Loading</title>`) that serves as its accessible name.

- **Announce Completion**: When the loading process finishes, the change must be conveyed to assistive technologies. A non&hyphen;visible status message like "Loading complete" should be placed in the `aria&hyphen;live` region or a separate element with `role="status"`.

---

## Web Specific

- Spinners are typically implemented using CSS animations on SVG or div elements for smooth performance across browsers.

- The "Load more" functionality relies on JavaScript to detect scroll position and fetch additional content via API calls.

---

## Developer Notes

- **Timing Logic**: Implement a `setTimeout` to delay the spinner's appearance by 1000ms. A second, longer timeout should be used to trigger the error state if the content fails to load.

- **ARIA Implementation for Spinner**:

```html  
<div class="visually-hidden" aria-live="assertive">
  </div>  
```

- Create a visually hidden `div` with `aria&hyphen;live="assertive"`.

- When loading starts, inject the spinner component (with its SVG `<title>`) and the status text into this live region.

- When loading ends, update the text in the live region to announce completion (e.g., "Loading complete").