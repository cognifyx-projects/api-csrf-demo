// server.js
// Dedicated demo for implementing CSRF (Cross-Site Request Forgery) mitigation.

const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const csrf = require('csurf'); // The CSRF middleware

const app = express();
const PORT = process.env.PORT || 6000;

// 1. Configure essential middleware
app.use(express.json()); // To parse JSON bodies
app.use(cookieParser());

// 2. Configure Session Middleware
app.use(session({
    secret: 'a-very-secret-key-for-session-signing', // Used to sign the session ID cookie
    resave: false, // Prevents session from being saved unnecessarily
    saveUninitialized: true,
    cookie: { 
        secure: false, // Should be true in production (HTTPS)
        httpOnly: true, // Prevents client-side JS access to session cookie
        maxAge: 3600000 // 1 hour lifetime
    }
}));

// 3. Configure CSRF Protection
const csrfProtection = csrf({ cookie: true });

// --- Endpoints ---

// A. GET Route: Fetches the token and sets the session cookie
// This is typically called when the client first loads the app.
app.get('/api/csrf-token', csrfProtection, (req, res) => {
    // The token is generated and stored in the session by the middleware.
    // It is sent to the client to be included in subsequent POST/PUT requests.
    res.json({ csrfToken: req.csrfToken() });
});

// B. POST Route: Requires the token for validation
app.post('/api/submit-form', express.urlencoded({ extended: false }), csrfProtection, (req, res) => {
    // If the request reaches here, the CSRF token was valid.
    res.status(200).json({ 
        message: "Success! CSRF token validated.",
        data: req.body 
    });
});

// 4. Global Error Handler (CRUCIAL for CSRF errors)
app.use((err, req, res, next) => {
    if (err.code === 'EBADCSRFTOKEN') {
        console.warn('CSRF Token Mismatch: Request blocked.');
        res.status(403).json({ error: 'Invalid CSRF token: Request blocked for security.' });
    } else {
        next(err);
    }
});

app.listen(PORT, () => console.log(`CSRF Demo Server running on port ${PORT}`));
