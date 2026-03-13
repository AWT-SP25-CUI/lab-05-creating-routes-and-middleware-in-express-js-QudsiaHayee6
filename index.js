const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

const myLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    // Appending log to file
    fs.appendFile('requests.log', `[${timestamp}] ${req.method} ${req.url}\n`, (err) => {
    if (err) {
    console.log("Error writing log file");
    }
});
next();
};

app.use(myLogger);
app.get('/', (req, res) => {
    res.send('Hello, World!');
});
app.get('/about', (req, res) => {
    res.send('About Us');
});

app.listen(port, () => {
console.log(`Server running at http://localhost:${port}`);
});