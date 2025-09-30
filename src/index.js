const express = require('express');
const { v4: uuidv4 } = require('uuid'); // generate unique IDs
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

let users = []; // In-memory user storage

// **************************************************************
// Create a User
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    const newUser = { 
        id: uuidv4(),
        name, 
        email 
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// Retrieve a User
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});

// Update a User
app.put('/users/:id', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const userIndex = users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }

    users[userIndex] = { 
        id: users[userIndex].id, 
        name, 
        email 
    };

    res.json(users[userIndex]);
});

// Delete a User
app.delete('/users/:id', (req, res) => {
    const userIndex = users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users.splice(userIndex, 1);
    res.status(204).send();
});

// Default route
app.get('/', (req, res) => {
    res.send('User Management API');
});

// **************************************************************

// Start the server (only if not in test mode)
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app; // Export the app for testing
