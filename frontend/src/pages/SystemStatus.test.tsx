import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import SystemStatus from "./SystemStatus";

describe("SystemStatus", () => {
  it("renders the status page heading", async () => {
    vi.stubGlobal("fetch", vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          api: "ok",
          database: "ok",
          application_name: "Pi Pantry",
          api_version: "v1",
        }),
      }) as unknown as Response
    ));

    render(<SystemStatus />);

    await waitFor(() => {
      expect(screen.getByText(/Live health check/i)).toBeInTheDocument();
    });
  });
});
