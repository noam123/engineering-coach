#!/usr/bin/env node
import type { ScaffoldStatus } from "./types/scaffold-status-types.js";

const commandArguments = process.argv.slice(2);

switch (commandArguments.join(" ")) {
  case "--help":
  case "help":
    process.stdout.write(
      [
        "engineering-coach (repository scaffold)",
        "",
        "Usage:",
        "  engineering-coach status    Print machine-readable implementation status.",
        "  engineering-coach --help    Show this help.",
        "",
        "The MCP App, sandbox, coaching, and learning ledger are not implemented.",
        "This command does not execute solutions or start an MCP server.",
        "",
      ].join("\n"),
    );
    break;
  case "status": {
    const scaffoldStatus: ScaffoldStatus = {
      phase: "scaffold",
      plannedLanguages: ["javascript", "typescript"],
      components: {
        mcpApp: "notImplemented",
        sandbox: "notImplemented",
        coaching: "notImplemented",
        ledger: "notImplemented",
      },
    };
    process.stdout.write(`${JSON.stringify(scaffoldStatus, null, 2)}\n`);
    break;
  }
  case "":
    process.stderr.write(
      "Cannot start engineering-coach: the MCP server and sandbox are not implemented. Run with --help for scaffold commands.\n",
    );
    process.exitCode = 1;
    break;
  default:
    process.stderr.write(
      "Unsupported command. This scaffold cannot execute solutions. Run with --help for available commands.\n",
    );
    process.exitCode = 1;
}
