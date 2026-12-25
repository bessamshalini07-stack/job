import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { createApp } from "../server.js";

const savedFile = new URL("../data/saved.json", import.meta.url);

test("saved jobs API supports save, duplicate prevention, and removal", async () => {
  const originalData = await readFile(savedFile, "utf8");
  const server = createApp();

  try {
    await writeFile(savedFile, "[]");

    await new Promise((resolve) => server.listen(0, resolve));

    const address = server.address();
    const baseUrl = `http://localhost:${address.port}`;

    // Save a job
    let response = await fetch(`${baseUrl}/api/saved`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: "j1" })
    });

    assert.equal(response.status, 201);

    // Try saving the same job again
    response = await fetch(`${baseUrl}/api/saved`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: "j1" })
    });

    assert.equal(response.status, 201);

    // Check that only one copy exists
    response = await fetch(`${baseUrl}/api/saved`);
    let jobs = await response.json();

    assert.equal(jobs.length, 1);
    assert.equal(jobs[0].id, "j1");

    // Try saving an unknown job
    response = await fetch(`${baseUrl}/api/saved`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId: "unknown" })
    });

    assert.equal(response.status, 404);

    // Remove the saved job
    response = await fetch(`${baseUrl}/api/saved/j1`, {
      method: "DELETE"
    });

    assert.equal(response.status, 200);

    // Confirm that the saved list is empty
    response = await fetch(`${baseUrl}/api/saved`);
    jobs = await response.json();

    assert.equal(jobs.length, 0);

  } finally {
    await new Promise((resolve) => {
      if (!server.listening) return resolve();
      server.close(resolve);
    });

    await writeFile(savedFile, originalData);
  }
});