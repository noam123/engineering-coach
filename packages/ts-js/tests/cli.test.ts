import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const cliPath = fileURLToPath(new URL("../dist/cli.js", import.meta.url));

test("help explicitly distinguishes scaffold commands from the product", () => {
  const commandResult = spawnSync(process.execPath, [cliPath, "--help"], {
    encoding: "utf8",
    timeout: 5_000,
  });

  assert.ifError(commandResult.error);
  assert.equal(commandResult.status, 0);
  assert.equal(commandResult.stderr, "");
  assert.match(commandResult.stdout, /does not execute solutions/);
  assert.match(commandResult.stdout, /not implemented/);
});

test("status is parseable JSON and does not advertise an executable sandbox", () => {
  const commandResult = spawnSync(process.execPath, [cliPath, "status"], {
    encoding: "utf8",
    timeout: 5_000,
  });

  assert.ifError(commandResult.error);
  assert.equal(commandResult.status, 0);
  assert.equal(commandResult.stderr, "");
  assert.equal(
    JSON.parse(commandResult.stdout).components.sandbox,
    "notImplemented",
  );
});

test("launch without arguments fails instead of impersonating an MCP server", () => {
  const commandResult = spawnSync(process.execPath, [cliPath], {
    encoding: "utf8",
    timeout: 5_000,
  });

  assert.ifError(commandResult.error);
  assert.equal(commandResult.status, 1);
  assert.equal(commandResult.stdout, "");
  assert.match(commandResult.stderr, /Cannot start/);
});

test("execution requests fail without echoing caller-supplied content", () => {
  const commandResult = spawnSync(
    process.execPath,
    [cliPath, "run", 'throw new Error("untrusted-source-sentinel")'],
    { encoding: "utf8", timeout: 5_000 },
  );

  assert.ifError(commandResult.error);
  assert.equal(commandResult.status, 1);
  assert.equal(commandResult.stdout, "");
  assert.match(commandResult.stderr, /cannot execute solutions/);
  assert.doesNotMatch(commandResult.stderr, /untrusted-source-sentinel/);
});
