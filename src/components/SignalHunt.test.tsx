import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SignalProgress, SignalToken } from "./SignalHunt";

describe("SignalToken", () => {
  it("collects its section signal on click", async () => {
    const onCollect = vi.fn();
    const user = userEvent.setup();
    render(<SignalToken id="about" found={false} onCollect={onCollect} />);

    await user.click(screen.getByRole("button", { name: /Collect hidden signal in About/i }));

    expect(onCollect).toHaveBeenCalledTimes(1);
    expect(onCollect).toHaveBeenCalledWith("about");
  });

  it("describes an already collected signal", () => {
    render(<SignalToken id="skills" found onCollect={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: /Signal skills already collected/i }),
    ).toBeInTheDocument();
  });
});

describe("SignalProgress", () => {
  it("shows the collection progress", () => {
    render(<SignalProgress count={2} total={5} />);
    expect(screen.getByRole("button", { name: /Signals 2\/5/i })).toBeInTheDocument();
  });
});
