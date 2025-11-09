# API Security: CSRF Mitigation Demo (Node.js/Express)

## 🌟 Overview
This project demonstrates a standard, robust defense against **CSRF (Cross-Site Request Forgery)** using **Node.js** and **Express.js**. CSRF mitigation is a fundamental requirement for secure APIs that use session-based authentication.

This validates critical senior-level competencies in API security, session management, and middleware configuration.

## 🛠 Competencies Demonstrated
* **CSRF Defense:** Implementing the "Synchronizer Token Pattern" via the `csurf` middleware.
* **Session Management:** Proper configuration of `express-session` and secure cookie settings (`httpOnly`).
* **Token Exchange:** Logic for generating and serving the unique token via a dedicated GET endpoint.
* **Error Handling:** Implementing a global handler to gracefully block requests with missing or invalid tokens (`EBADCSRFTOKEN`).

## 🚀 How it Works
1.  A client performs a **GET** request to `/api/csrf-token` to receive a unique token.
2.  This token is stored in the client's memory. A corresponding secret is stored in the user's session on the server.
3.  When the client performs a sensitive action (**POST** to `/api/submit-form`), the client must send the token back in the body (or a header).
4.  The server compares the submitted token to the session secret. If they don't match, the request is blocked (`403 Forbidden`).