
# Guidelines

---

## Definition

**Error pages** are crucial for maintaining a good user experience when things go wrong. Instead of showing a broken page or a cryptic browser error, these pages inform the user about the issue in a clear, helpful way and provide a path forward. They handle specific issues like non&hyphen;existent pages (404), server&hyphen;side problems (500), or access restrictions (401/403).

---

## Page Not Found (404)

### 
Definition

This page is displayed when a user tries to access a URL that does not exist on the server.


### Usage

Use this page when a user:

- Clicks a broken link that leads to a non&hyphen;existent page.

- Manually types a web address incorrectly.

- Tries to access a page that has been moved or deleted.

### Behavior

- The page content (pictogram, text, button) is placed inside a container on the main page layout.

- The page must include a button that redirects the user to a safe, primary location, like the homepage.

- The standard site header and navigation should be present.

### UI Guidelines

- **H1 (Primary Heading):** `Page not found`

- **Description:** A clear, simple description of the issue.

- **Visuals:** Include a relevant, non&hyphen;alarming pictogram.

- **Things to Avoid:**

### Accessibility

- **Illustrations:** Any pictograms or illustrations should be considered decorative. They must have an empty alt attribute (`alt=""`) to be ignored by screen readers.

- **Future WCAG 2.2:** Contact information must be presented clearly and consistently across all error pages to comply with success criterion **3.2.6 Consistent help**.

### Web Specific

- **HTML Page Title:** The page's `<title>` tag should be formatted as: `Page not found – [Service Name] – ( Mijn Youforce )`.

### Developer Notes

- This page should be triggered by a `404 Not Found` HTTP response status code from the server.

---

## Server Error (500)

### Definition

This page is displayed when an unexpected internal error occurs on the server, preventing it from fulfilling a valid request.


### Usage

- Use this page for any unexpected server&hyphen;side problem.

- This page should be a temporary state. If a problem cannot be fixed quickly, the service should be taken down and a "Service Down" page should be used instead.

### Behavior

- The page content is placed inside a container on the main page layout.

- It includes a button that redirects the user to a safe location, like the homepage.

- The standard site header and navigation should be present.

### UI Guidelines

- **H1 (Primary Heading):** `Server error`

- **Description:** Use the standard text: `We're sorry, an unexpected error has occurred and it has been logged. We will try to fix it as soon as possible.`

- **Visuals:** Include a relevant pictogram.

- **Things to Avoid:**

### Accessibility

- **Illustrations:** Illustrations must be decorative and use an empty alt attribute (`alt=""`).

- **Future WCAG 2.2:**

### Web Specific

- **HTML Page Title:** The page's `<title>` tag should be formatted as: `Server error – [Service Name] – ( Mijn Youforce )`.

### Developer Notes

- This page should be triggered by a `500 Internal Server Error` HTTP response status code.

- **Crucially, all 500&hyphen;level errors must be logged** on the backend to help developers diagnose and fix the issue quickly.

---

## Access Denied / Forbidden (403)




### Definition

This page is shown when the server understands the user's request but refuses to authorize it. This means the user is authenticated (logged in) but lacks the specific permissions to access the resource.


### Usage

Use this page for specific, permission&hyphen;based access restrictions. Examples include:

- A user attempts to log in with Single Sign&hyphen;On (SSO) when their organization does not permit it for their user role.

- A user tries to access the service from an IP address that is outside their organization's allowed range.

### Behavior

- The page content is placed inside a container and may display a specific, contextual error message explaining *why* access is denied.

- It provides a button to redirect the user or prompt them to try an alternative action (e.g., "Log in again").

- The standard site header and navigation should be present.

### UI Guidelines

- **H1 (Primary Heading):** `Access denied`

- **Description:** The descriptive text should be specific to the error case.

- **Visuals:** Include a relevant pictogram.

- **Things to Avoid:** Do not use technical jargon, informal language, or red text. Do not include breadcrumbs.

### Accessibility

- **Illustrations:** Illustrations must be decorative and use an empty alt attribute (`alt=""`).

- **Future WCAG 2.2:** Provide clear and consistent contact information or guidance.

### Web Specific

- **HTML Page Title:** The page's `<title>` tag should be formatted as: `Access denied – [Service Name] – ( Mijn Youforce )`.

### Developer Notes

- This page should be triggered by a `403 Forbidden` HTTP response status code.

- The backend should provide a specific error type (e.g., `ip&hyphen;not&hyphen;allowed&hyphen;for&hyphen;privilege&hyphen;users`) to allow the frontend to display the correct descriptive message.

---

## Technical Difficulties (400, 401)




### Definition

This page handles general client&hyphen;side errors where the request itself is invalid (400) or requires authentication that has failed or not been provided (401).


### Usage

- **400 Bad Request:** Use when the server cannot process the request due to an issue on the client's end, such as a malformed URL, an invalid cookie, or a file upload that is too large.

- **401 Unauthorized:** Use when a user tries to access a protected resource without providing valid authentication credentials (i.e., they are not logged in or their session has expired).

### Behavior

- The page content is placed inside a container.

- It provides a clear call to action, such as a button to "Try again" or redirect to the login page.

- The standard site header and navigation should be present.

### UI Guidelines

- **H1 (Primary Heading):** `Technical difficulties`

- **Description:** Provide a general message explaining that something went wrong with the request.

- **Visuals:** Include a relevant pictogram.

- **Things to Avoid:** Do not use technical jargon (`400`, `401`), informal language, or red text. Do not include breadcrumbs.

### Accessibility

- **Illustrations:** Illustrations must be decorative and use an empty alt attribute (`alt=""`).

- **Future WCAG 2.2:** Provide clear and consistent contact information.

### Web Specific

- **HTML Page Title:** The page's `<title>` tag should be formatted as: `Technical difficulties – [Service Name] – ( Mijn Youforce )`.

### Developer Notes

- Trigger this page for `400 Bad Request` and `401 Unauthorized` HTTP status codes.

- For a **401 error**, the primary action should almost always be to redirect the user to the login page.

- For a **400 error**, a "Try again" or "Go to homepage" button is appropriate.

- Do not use technical jargon like `404` in the user&hyphen;facing text.

- Do not use informal or humorous language like "Oops!"

- Do not use red text for warnings.

- Do not include breadcrumbs.

- Do not use technical jargon like `500` or `internal server error`.

- Avoid phrases like "We are experiencing technical difficulties."

- Do not use red text for warnings.

- Do not include breadcrumbs.

- **3.2.6 Consistent help:** Provide clear and consistent contact information.

- **3.3.7 Redundant entry:** Whenever possible, save and store any information the user entered before the error occurred.

- **SSO Restriction Example (EN):** `Processes for professionals are not available. It appears you are logged in with Single Sign On. For your organization, this is not allowed for professionals. Log in with your onyouforce account to access Mijn Youforce.`

- **IP Restriction Example (EN):** `It appears that you are logged in outside the IP range that your organization allows. Make sure you log in to your company network. For more information, please contact your Youforce Administrator.`