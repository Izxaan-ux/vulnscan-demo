// Example vulnerable code for testing
const express = require('express');
const app = express();

// No authentication check
app.get('/admin', (req, res) => {
    res.send('Sensitive admin data');
});

app.listen(3000);
