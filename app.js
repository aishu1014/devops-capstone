const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>DevOps Capstone Project</h1>
        <h2>Welcome to my Node.js Application</h2>
        <p>End-to-End CI/CD Pipeline</p>
        <p>GitHub | Jenkins | Docker | AWS</p>
        <p>Prometheus | Grafana</p>
        <p>Application is running successfully!</p>
    `);
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});