import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

function renderHome() {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  return render(<RouterProvider router={router} />);
}

afterEach(() => cleanup());

describe("live cluster state", () => {
  it("shows no invented cluster health, incidents, or diagnostic output", async () => {
    renderHome();

    expect(await screen.findByText("No live cluster data")).toBeInTheDocument();
    expect(screen.getByText("Connection unavailable")).toBeInTheDocument();
    expect(screen.queryByText("production-eu-west")).not.toBeInTheDocument();
    expect(screen.queryByText(/CrashLoopBackOff/)).not.toBeInTheDocument();
    expect(screen.queryByText("98%", { exact: true })).not.toBeInTheDocument();
    expect(screen.queryByText("Diagnostic scan completed")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Analyze issue|Preview repair/i })).not.toBeInTheDocument();
  });

  it("keeps root password collection out of the bridge setup flow", async () => {
    renderHome();

    fireEvent.click(screen.getByRole("button", { name: "Bridge setup" }));

    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument());
    expect(document.querySelector('input[type="password"]')).toBeNull();
    expect(screen.getByText(/Do not share passwords, private keys, or access tokens/)).toBeInTheDocument();
  });
});