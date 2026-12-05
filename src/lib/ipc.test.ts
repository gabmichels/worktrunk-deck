import { invoke } from "@tauri-apps/api/core";
import { describe, expect, it, vi } from "vitest";
import { listWorktrees } from "./ipc";

vi.mock("@tauri-apps/api/core", () => ({ invoke: vi.fn() }));

describe("listWorktrees IPC validation", () => {
  it("retains opaque envelope metadata for the adapter", async () => {
    const repo = {
      repo: "demo-app", repoPath: "/repos/demo-app", load: "ok",
      worktrees: [{ opaque: "row" }], listMetadata: { opaque: "context" },
    };
    vi.mocked(invoke).mockResolvedValueOnce({ repos: [repo], generatedAt: 123 });
    expect(await listWorktrees(true)).toEqual({ repos: [repo], generatedAt: 123 });
    expect(invoke).toHaveBeenLastCalledWith("list_worktrees", { full: true });
  });

  it("still accepts legacy results without metadata", async () => {
    const repo = { repo: "demo-app", repoPath: "/repos/demo-app", load: "ok", worktrees: [] };
    vi.mocked(invoke).mockResolvedValueOnce({ repos: [repo], generatedAt: 123 });
    expect(await listWorktrees()).toEqual({ repos: [repo], generatedAt: 123 });
  });
});
