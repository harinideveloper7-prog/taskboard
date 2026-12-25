import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { StatusBadge, PriorityBadge } from "@/components/tasks/TaskBadges";

describe("TaskBadges", () => {
  it("renders status badges with the right text", () => {
    render(<StatusBadge status="Completed" />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  it("renders priority badges with the right text", () => {
    render(<PriorityBadge priority="High" />);
    expect(screen.getByText("High")).toBeInTheDocument();
  });

  it("applies emerald styling for Completed status", () => {
    render(<StatusBadge status="Completed" />);
    const badge = screen.getByText("Completed");
    expect(badge.className).toContain("emerald");
  });

  it("applies rose styling for High priority", () => {
    render(<PriorityBadge priority="High" />);
    const badge = screen.getByText("High");
    expect(badge.className).toContain("rose");
  });
});