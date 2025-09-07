const express = require('express');
const cors = require('cors'); // <-- Add this line
const path = require('path');

// Importing Routes
const authRoutes = require('./routes/auth.routes');
const chatRoutes = require('./routes/chat.routes');
const cookieParser = require('cookie-parser');

const app = express();



// CORS setup
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname,'../public')))

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);


app.get('*name', (req, res) => {
res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app;