const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const server = spawn(process.execPath, ['app.js']);

after(() => {
    server.kill();
});

test('Application health check', async () => {
    let response;

    for (let i = 0; i < 30; i++) {
        try {
            response = await fetch('http://localhost:3000/health');
            break;
        } catch {
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }

    assert.ok(response, 'Application did not start');
    assert.equal(response.status, 200);

    const data = await response.json();
    assert.equal(data.status, 'UP');
});