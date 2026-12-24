/** Describes repository readiness without advertising unimplemented capabilities. */
export interface ScaffoldStatus {
  phase: "scaffold";
  plannedLanguages: readonly ["javascript", "typescript"];
  components: {
    mcpApp: "notImplemented";
    sandbox: "notImplemented";
    coaching: "notImplemented";
    ledger: "notImplemented";
  };
}
