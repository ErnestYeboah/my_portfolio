import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Navbar from "../components/Navbar";

const LocationOutput = () => {
  const { pathname, hash } = useLocation();
  return <output data-testid="location">{`${pathname}${hash}`}</output>;
};

const renderNavbar = (initialPath = "/") =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Navbar />
      <LocationOutput />
    </MemoryRouter>,
  );

describe("Navbar", () => {
  it("renders the brand and all primary navigation links", () => {
    renderNavbar();

    expect(screen.getByRole("link", { name: "ERNEST YEBOAH" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "HOME" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "ABOUT" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "SERVICES" })).toHaveAttribute(
      "href",
      "/#services",
    );
    expect(screen.getByRole("link", { name: "CONTACT" })).toHaveAttribute(
      "href",
      "/#contact",
    );
    expect(screen.getAllByRole("link")).toHaveLength(5);
  });

  it("opens and closes the mobile navigation with the menu button", async () => {
    const user = userEvent.setup();
    renderNavbar();

    const menuButton = screen.getByRole("button", { name: "Open navigation menu" });
    const navigation = screen.getByRole("navigation", { name: "" });
    const links = document.getElementById("site-navigation");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(links).not.toHaveClass("is-open");

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(navigation.querySelector("#site-navigation")).toHaveClass("is-open");

    await user.click(screen.getByRole("button", { name: "Close navigation menu" }));
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(links).not.toHaveClass("is-open");
  });

  it("closes the mobile navigation when Escape is pressed", async () => {
    const user = userEvent.setup();
    renderNavbar();

    await user.click(screen.getByRole("button", { name: "Open navigation menu" }));
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(document.getElementById("site-navigation")).not.toHaveClass("is-open");
  });

  it("closes the mobile navigation after selecting a page link", async () => {
    const user = userEvent.setup();
    renderNavbar();

    await user.click(screen.getByRole("button", { name: "Open navigation menu" }));
    await user.click(screen.getByRole("link", { name: "ABOUT" }));

    expect(screen.getByTestId("location")).toHaveTextContent("/about");
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it.each([
    ["SERVICES", "/#services"],
    ["CONTACT", "/#contact"],
  ])("navigates from About to the Home %s section", async (linkName, expectedLocation) => {
    const user = userEvent.setup();
    renderNavbar("/about");

    await user.click(screen.getByRole("link", { name: linkName }));

    expect(screen.getByTestId("location")).toHaveTextContent(expectedLocation);
  });

  it("smoothly scrolls to Services and Contact when already on Home", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollIntoView",
    );
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scrollIntoView,
    });

    try {
      render(
        <MemoryRouter initialEntries={["/"]}>
          <Navbar />
          <div id="services" />
          <div id="contact" />
        </MemoryRouter>,
      );

      await user.click(screen.getByRole("link", { name: "SERVICES" }));
      await user.click(screen.getByRole("link", { name: "CONTACT" }));

      expect(scrollIntoView).toHaveBeenNthCalledWith(1, {
        behavior: "smooth",
        block: "start",
      });
      expect(scrollIntoView).toHaveBeenNthCalledWith(2, {
        behavior: "smooth",
        block: "start",
      });
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(
          HTMLElement.prototype,
          "scrollIntoView",
          originalDescriptor,
        );
      } else {
        Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
      }
    }
  });
});
