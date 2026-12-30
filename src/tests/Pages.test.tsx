import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import About from "../views/About/About";
import Home from "../views/Home/Home";
import Footer from "../views/Home/Footer";

vi.mock("../views/Home/ScrollBall", () => ({ default: () => <span data-testid="scroll-ball" /> }));

const renderWithRouter = (ui: ReactNode, initialPath = "/") =>
  render(<MemoryRouter initialEntries={[initialPath]}>{ui}</MemoryRouter>);

describe("Footer", () => {
  it("renders the contact CTA, page navigation, social links, and name watermark", () => {
    renderWithRouter(<Footer />);

    expect(screen.getByRole("contentinfo")).toHaveAttribute("id", "contact");
    expect(screen.getByRole("link", { name: /let’s talk/i })).toHaveAttribute(
      "href",
      "mailto:yeboahernest246@gmail.com",
    );
    expect(screen.getByRole("navigation", { name: "Footer navigation" })).toHaveTextContent(
      "HomeServicesAbout",
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ErnestYeboah",
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      expect.stringContaining("linkedin.com"),
    );
    expect(screen.getByText("ERNEST YEBOAH")).toBeInTheDocument();
    expect(document.querySelector(".footer_k_letter")).toHaveTextContent("k");
  });
});

describe("Home page", () => {
  it("assembles the hero, work, service, and contact sections", () => {
    renderWithRouter(<Home />);

    expect(screen.getByRole("heading", { name: /fullstack developer/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "profile_image" })).toHaveAttribute(
      "src",
      "/images/profile.png",
    );
    expect(screen.getByRole("heading", { name: "MY WORKS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "SERVICES" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveAttribute("id", "contact");
    expect(screen.getByTestId("scroll-ball")).toBeInTheDocument();
  });
});

describe("About page", () => {
  it("renders biography, skill groups, interests, and footer", () => {
    renderWithRouter(<About />, "/about");

    expect(screen.getByRole("heading", { name: /building thoughtful digital products/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "SKILLS / TOOLS" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Frontend Development" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Backend Development" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "INTERESTS / HOBBIES" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Video games and movies" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

describe("App routing", () => {
  it("renders the home route by default", () => {
    renderWithRouter(<App />);

    expect(screen.getByRole("heading", { name: "MY WORKS" })).toBeInTheDocument();
  });

  it("renders the about route", () => {
    renderWithRouter(<App />, "/about");

    expect(screen.getByRole("heading", { name: "SKILLS / TOOLS" })).toBeInTheDocument();
  });

  it("scrolls to the top when the route changes without a hash", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    renderWithRouter(<App />, "/about");

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "auto" });
    scrollTo.mockRestore();
  });
});
