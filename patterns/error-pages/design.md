
# Design

---

## When to use

### Page Not Found (404)

Use this page when a user tries to access a **URL that doesn't exist**. This happens if they:

- Click a broken or old link.

- Type a web address incorrectly.

- Try to visit a page that has been deleted.

---

### Server Error (500)


Use this page for an **unexpected problem on our end (the server)**. It's a temporary measure for when the service fails to respond correctly, but the user's request was valid.

---

### Access Denied / Forbidden (403)


Use this page when a user is **logged in but doesn't have the specific permissions** to view the content. The system knows who they are, but is intentionally blocking access due to a rule. This includes situations like:

- Trying to log in from a restricted IP address.

- Using a login method (like SSO) that is not allowed for their role.

---

### Technical Difficulties (400 / 401)


Use this general page for **client&hyphen;side errors**, meaning the problem started with the user's browser or request.

- **When to use for a 400 Bad Request:** The user's browser sent a request the server couldn't understand (e.g., an invalid URL format, a file that's too large, or a corrupted cookie).

- **When to use for a 401 Unauthorized:** The user is trying to access a page that requires them to be **logged in**, but they currently are not.

  
![400](https://studio-assets.supernova.io/design-systems/489281/76860e75-15ad-4a14-863a-ee228f59852c.png)  
400  
![401](https://studio-assets.supernova.io/design-systems/489281/b36caf8a-bdbc-4de9-9c05-e6c5c01172bd.png)  
401  
![403](https://studio-assets.supernova.io/design-systems/489281/fc0aa5f1-229e-4a2d-9afd-ffdb281689e7.png)  
403  
![404](https://studio-assets.supernova.io/design-systems/489281/b9fad383-3168-45e4-bea7-e620f59bd834.png)  
404  
![500](https://studio-assets.supernova.io/design-systems/489281/f4dbd1ca-a858-4873-bb4c-b465d73ee5aa.png)  
500  
