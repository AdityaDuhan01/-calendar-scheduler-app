import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import PostSummary from "../components/PostSummary";

describe("PostSummary", () => {
  it("shows an empty message when there are no posts", () => {
    render(<PostSummary counts={{}} />);
    expect(screen.getByText(/no posts scheduled yet/i)).toBeInTheDocument();
  });

  it("renders one line per date with the correct count", () => {
    render(<PostSummary counts={{ "2026-08-20": 2, "2026-08-21": 1 }} />);
    expect(screen.getByText("2026-08-20: 2 posts")).toBeInTheDocument();
    expect(screen.getByText("2026-08-21: 1 post")).toBeInTheDocument();
  });
});
