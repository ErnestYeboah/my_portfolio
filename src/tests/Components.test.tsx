import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Button from "../components/Button";
import SocialLinks from "../components/SocialLinks";
import ServiceCard from "../views/Home/ServiceCard";
import Services from "../views/Home/Services";
import WorkCard from "../views/Home/WorkCard";
import WorksWrapper from "../views/Home/WorksWrapper";
import { serviceGroups } from "../utils/skillsData";

describe("Button", () => {
  it("opens the resume PDF in a new tab with safe window features", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Button />);

    await user.click(screen.getByRole("button", { name: /view cv/i }));

    expect(open).toHaveBeenCalledWith(
      "/images/Ernest_Yeboah_Resume.pdf",
      "_blank",
      "noopener,noreferrer",
    );
    open.mockRestore();
  });
});

describe("SocialLinks", () => {
  it("renders each social and contact destination", () => {
    render(<SocialLinks />);

    expect(screen.getByRole("link", { name: /facebook/i })).toHaveAttribute(
      "href",
      expect.stringContaining("facebook.com"),
    );
    expect(screen.getByRole("link", { name: /yeboahernest246@gmail.com/i })).toHaveAttribute(
      "href",
      "mailto:yeboahernest246@gmail.com",
    );
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      expect.stringContaining("linkedin.com"),
    );
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/ErnestYeboah",
    );
    expect(screen.getByRole("link", { name: /0591431484/i })).toHaveAttribute(
      "href",
      "tel:0591431484",
    );
  });
});

describe("ServiceCard and Services", () => {
  it("renders the provided service title, summary, and skill list", () => {
    render(<ServiceCard group={serviceGroups[0]} />);

    expect(screen.getByRole("heading", { name: "Frontend Development" })).toBeInTheDocument();
    expect(screen.getByText(serviceGroups[0].summary)).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Frontend Development skills" })).toHaveTextContent(
      "React",
    );
    expect(document.querySelectorAll(".tile")).toHaveLength(10);
  });

  it("renders all service groups in the services section", () => {
    render(<Services />);

    expect(screen.getByRole("region", { name: "Services and skills" })).toHaveAttribute(
      "id",
      "services",
    );
    expect(screen.getByRole("heading", { name: "SERVICES" })).toBeInTheDocument();
    for (const group of serviceGroups) {
      expect(screen.getByRole("heading", { name: group.title })).toBeInTheDocument();
    }
  });
});

describe("WorkCard and WorksWrapper", () => {
  it("renders video, title, and project technology chips", () => {
    render(
      <WorkCard
        title="Example project"
        video_url="/videos/example.mp4"
        attributesData={["React", "TypeScript"]}
      />,
    );

    expect(screen.getByText("Example project")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(document.querySelector("video")).toHaveAttribute("src", "/videos/example.mp4");
    expect((document.querySelector("video") as HTMLVideoElement).muted).toBe(true);
    expect(document.querySelector("video")).toHaveAttribute("loop");
  });

  it("plays the project video on hover", () => {
    const play = vi.fn().mockResolvedValue(undefined);
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = play;
    const { container } = render(
      <WorkCard title="A project" video_url="/video.mp4" attributesData={[]} />,
    );

    fireEvent.mouseEnter(container.querySelector("video")!);

    expect(play).toHaveBeenCalledOnce();
    HTMLMediaElement.prototype.play = originalPlay;
  });

  it("renders all four work samples and the section heading", () => {
    render(<WorksWrapper />);

    expect(screen.getByRole("heading", { name: "MY WORKS" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByText("Akoko Takra Official Website")).toBeInTheDocument();
    expect(screen.getByText("Mobile Storm Trivia")).toBeInTheDocument();
    expect(screen.getByText("Mobile Contacts Sharing App")).toBeInTheDocument();
    expect(document.querySelectorAll(".work_card video")).toHaveLength(4);
  });
});
