const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (index.html, css, etc.) from this folder
app.use(express.static(__dirname));

// Simple health check endpoint used by test.sh
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Jenkins demo app is running' });
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
