const { test } = require("node:test");
const assert = require("node:assert/strict");
const server = require("../server");

test("application responds with HTTP 200 and correct content", async () => {
    await new Promise((resolve) => {
        server.listen(0, "127.0.0.1", resolve);
    });

    try {
        const port = server.address().port;

        const response = await fetch(`http://127.0.0.1:${port}`);

	const body = await response.text();

	assert.equal(body, "This is an intentionally incorrect response");

        assert.match(body, /Day 21 - development Mode/);
    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});