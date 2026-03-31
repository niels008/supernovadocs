
# Guidelines

---

## Definition

The **Document Drawer** is a specialized component used to preview documents such as PDFs, images, or other files directly within the user interface. On desktop devices, it appears as a drawer that slides in from the side. On mobile devices, it functions as a separate, dedicated page to optimize the viewing experience on smaller screens.

---

## Usage

Use the Document Drawer component when you need to:

- **Provide a quick preview:** Allow users to view the contents of an uploaded or selected file without needing to download it or open a new browser tab.

- **Confirm a selection:** Let users verify they have selected the correct file before proceeding with an action, such as submitting a form or attaching a document.

- **Offer contextual actions:** Provide related actions for the document, such as downloading, deleting, or printing it.

This component is typically triggered by clicking on a file upload component, a link to a document, or a "Preview" button.

---

## Behavior

- **Triggering:** The document preview is displayed when a user clicks on a button or a component representing a file.

- **Document Navigation:** For multi&hyphen;page documents, the user navigates through the pages by scrolling vertically within the preview area.

- **Closing:**

- **Actions:** The component can be configured to include additional actions, such as "Delete" or "Download," which are typically located in the header.

---

## UI Guidelines

### Title

- **Content:** The title should be the name of the viewed document. This can be a generic name (e.g., "Payslip") or the specific filename (e.g., "Invoice&lowbar;Oct&lowbar;2025.pdf").

- **Heading:** The title must use a level 2 (`<h2>`) heading element for proper document structure and accessibility.

### Controls

- **Zoom:** The preview must include "Zoom In" and "Zoom Out" buttons.

- **Actions:** The close button and other actions (Download, Delete) should be placed in the header for easy access.

---

## Accessibility

- **Zoom Functionality:** To meet WCAG 2.1 Success Criterion 1.4.4 (Resize text), the document must be viewable and functional when zoomed to 200%.

- **Keyboard Navigation:** All interactive elements, including zoom controls, action buttons, and the close button, must be fully operable with a keyboard.

- **Focus Management (Desktop):**

- **Screen Reader Support (Desktop):**

---

## Web Specific (Responsive Behavior)

### Desktop

- **Display:** The document is displayed in a drawer that slides in from the right side of the screen.

- **Size:** The drawer should cover **50%** of the viewport width, allowing the user to maintain the context of the page they are on.

- **Overlay:** The main page content behind the drawer should be covered by a scrim (semi&hyphen;transparent overlay) to indicate it is inactive.

### Mobile

- **Display:** The document is displayed on a **separate page** that takes over the full screen to provide the best possible viewing experience.

- **Navigation:** This view functions as a new page in the browser's history, allowing the user to use the standard back button to return to the previous screen.

- On **desktop**, the user can close the drawer using the dedicated close (`X`) button.

- On **mobile**, the user can close the preview page using the native or browser **back button**.

- Each click on "Zoom In" should increase the magnification by 25%.

- The component must support zooming up to at least 200% to comply with WCAG standards.

- When the drawer opens, keyboard focus must move into the drawer.

- Focus must be trapped within the drawer, preventing users from tabbing to the content behind it.

- When the drawer closes, focus must return to the element that originally opened it.

- The drawer container should use `role="dialog"` and `aria&hyphen;modal="true"`.

- Use `aria&hyphen;labelledby` to associate the dialog with the document title.

- The close button needs an accessible label, such as `aria&hyphen;label="Close document preview"`.