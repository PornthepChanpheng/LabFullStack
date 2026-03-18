const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:5173' })); // Vite default port
app.use(express.json());

// Routes
app.use('/api/users',  require('./routes/users'));
app.use('/api/groups', require('./routes/groups'));

// Health check
app.get('/', (req, res) => res.json({ status: 'API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));