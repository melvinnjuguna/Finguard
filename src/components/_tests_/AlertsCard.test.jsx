import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AlertsCard } from "../AlertsCard";

describe("AlertsCard Component", () => {
  it('renders white "No alerts" card when meta is undefined (safe user)', () => {
    const { container } = render(
      <AlertsCard
        meta={undefined}
        onDismiss={() => {}}
        onFreezeCard={() => {}}
      />,
    );
    expect(screen.getByText("No alerts")).toBeInTheDocument();
    expect(container.firstChild).toHaveClass("bg-white");
  });

  it("renders yello warning card with breach details and fires onDismiss on click", () => {
    const mockDismiss = vi.fn();
    const mockMeta = {
      suggestCardFreeze: true,
      alerts: [
        {
          incidentName: "MetroMart POS Skim",
          domain: "metromart.co.ke",
          incidentDate: "2026-11-20",
          detecteddate: "2026-11-22T14:00:00Z",
        },
      ],
    };

    const { container } = render(
      <AlertsCard
        meta={mockMeta}
        onDismiss={mockDismiss}
        onFreezeCard={() => {}}
      />,
    );

    expect(container.firstChild).toHaveClass("bg-warning");
    expect(screen.getByText(/MetroMart POS Skim/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(mockDismiss).toHaveBeenCalledTimes(1);
  });
});
