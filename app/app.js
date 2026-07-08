const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>DevOps Technical Assignment</h1>
        <h2>Application Successfully Deployed on AWS EC2</h2>
        <p>Name: Rajesh Galipelli</p>
        <p>Status: Auto Deployment Successful</p>
    `);
});

app.get('/health', (req, res) => {
    res.json({
        status: "UP",
        message: "Application is healthy"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

