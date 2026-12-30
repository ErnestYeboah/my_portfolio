import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ScrollBall from "../views/Home/ScrollBall";

describe("ScrollBall", () => {
  it("starts hidden until its page landmarks are available", () => {
    const { container } = render(<ScrollBall />);

    const ball = container.querySelector(".scroll_ball");
    expect(ball).toBeInTheDocument();
    expect(ball).toHaveStyle({ visibility: "hidden" });
  });
});
