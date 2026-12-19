import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";
import express from "express";
import app, { errorHandler } from "../src/app.js";

async function withServer(handler, run) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("GET /api/health returns the success envelope and request ID", async () => {
  await withServer(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("x-request-id"), /^[0-9a-f-]{36}$/i);
    assert.deepEqual(await response.json(), {
      success: true,
      data: { status: "ok" },
    });
  });
});

test("unknown routes return a safe API error envelope", async () => {
  await withServer(app, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/missing`);
    const body = await response.json();
    assert.equal(response.status, 404);
    assert.equal(body.success, false);
    assert.equal(body.error.code, "NOT_FOUND");
    assert.equal(body.error.requestId, response.headers.get("x-request-id"));
    assert.equal("stack" in body.error, false);
  });
});

test("error middleware hides internal error details", async () => {
  const testApp = express();
  testApp.use((req, _res, next) => {
    req.requestId = "test-request-id";
    next(new Error("sensitive internal detail"));
  });
  testApp.use(errorHandler);

  await withServer(testApp, async (baseUrl) => {
    const response = await fetch(baseUrl);
    const body = await response.json();
    assert.equal(response.status, 500);
    assert.deepEqual(body, {
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "An unexpected server error occurred.",
        requestId: "test-request-id",
      },
    });
  });
});
