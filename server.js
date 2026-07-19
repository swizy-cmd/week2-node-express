require('dotenv').config();
const express = require('express');
const app = express();

// Use the PORT from .env, or fallback to 3000
const port = process.env.PORT || 3000;

// BONUS: Custom middleware to log requests
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});

// Middleware to parse incoming JSON data
app.use(express.json());

// 1. GET / -> "My Week 2 API!"
app.get('/', (req, res) => {
    // Wrapping in basic HTML to satisfy the "serve a static HTML page" test hint
    res.send('<h1>My Week 2 API!</h1>'); 
});

// 2. POST /user -> Accepts {name, email}; responds "Hello, [name]!"
app.post('/user', (req, res) => {
    const { name, email } = req.body;
    
    // Error handling (400 for missing data)
    if (!name || !email) {
        return res.status(400).json({ error: "Missing data: name and email are required" });
    }
    
    res.json({ message: `Hello, ${name}!` });
});

// 3. GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`);
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});