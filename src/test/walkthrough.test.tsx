import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { WalkthroughProvider, WalkthroughButton } from "@/components/walkthrough/Walkthrough";
vi.mock("@tanstack/react-router", () => ({ Link: ({ to, children, ...rest }: any) => <a href={to} {...rest}>{children}</a> }));
const mount = () => render(<WalkthroughProvider><WalkthroughButton /></WalkthroughProvider>);
beforeEach(() => localStorage.clear());
afterEach(cleanup);
describe("Walkthrough", () => {
  it("offers an optional introduction and supports resuming after closing", async () => {
    mount();
    fireEvent.click(await screen.findByText("Take the walkthrough"));
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Make the traveler yours")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save & close" }));
    fireEvent.click(screen.getByRole("button", { name: "Walkthrough" }));
    expect(screen.getByText("Make the traveler yours")).toBeInTheDocument();
    await waitFor(() => expect(JSON.parse(localStorage.getItem("ready-set-rescue-walkthrough-v1")!).step).toBe(1));
  });
  it("lets visitors skip the invitation and jump, finish or restart", async () => {
    mount();
    fireEvent.click(await screen.findByText("Maybe later"));
    expect(screen.queryByText("New to the valley?")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Walkthrough" }));
    fireEvent.click(screen.getByText("All chapters · jump to a feature"));
    fireEvent.click(screen.getByRole("button", { name: "12. Good to know" }));
    expect(screen.getByRole("link", { name: /Begin adventure/ })).toHaveAttribute("href", "/adventure");
    fireEvent.click(screen.getByText("Restart walkthrough"));
    expect(screen.getByText("Your little guide to Kindred Valley")).toBeInTheDocument();
  });
  it("restores a saved chapter without showing the first-visit invitation", async () => {
    localStorage.setItem("ready-set-rescue-walkthrough-v1", JSON.stringify({ seen: true, step: 6 }));
    mount();
    fireEvent.click(screen.getByRole("button", { name: "Walkthrough" }));
    expect(await screen.findByText("Take preparedness home")).toBeInTheDocument();
    expect(screen.queryByText("New to the valley?")).not.toBeInTheDocument();
  });
});
