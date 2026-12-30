import { useLayoutEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type BallPath = {
  startX: number;
  startY: number;
  impactX: number;
  impactY: number;
  endX: number;
  endY: number;
  width: number;
  worksStart: number;
  worksEnd: number;
  servicesStart: number;
  servicesEnd: number;
  servicesExit: number;
  servicesReentry: number;
};

const clampProgress = (value: number) => Math.max(0, Math.min(value, 1));
const mix = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;
const impactAt = 0.9;
const bounceEnd = 0.96;

const ScrollBall = () => {
  const [path, setPath] = useState<BallPath | null>(null);
  const { scrollYProgress } = useScroll();

  useLayoutEffect(() => {
    const page = document.getElementById("home-page");
    const start = document.getElementById("scroll-ball-start");
    const impact = document.getElementById("scroll-ball-impact");
    const end = document.getElementById("scroll-ball-end");
    const works = document.querySelector<HTMLElement>(".work_section");
    const services = document.getElementById("services");
    const footer = document.getElementById("contact");
    if (!page || !start || !impact || !end || !works || !services || !footer) return;

    const measure = () => {
      const pageRect = page.getBoundingClientRect();
      const startRect = start.getBoundingClientRect();
      const impactRect = impact.getBoundingClientRect();
      const endRect = end.getBoundingClientRect();
      const worksRect = works.getBoundingClientRect();
      const servicesRect = services.getBoundingClientRect();
      const startY = startRect.top - pageRect.top + startRect.height / 2;
      const impactY = impactRect.top - pageRect.top + impactRect.height / 2;
      const endY = endRect.top - pageRect.top + endRect.height / 2;
      const impactTravel = Math.max(1, impactY - startY);
      const worksTop = worksRect.top - pageRect.top;
      const worksBottom = worksRect.bottom - pageRect.top;
      const servicesTop = servicesRect.top - pageRect.top;
      const servicesBottom = servicesRect.bottom - pageRect.top;
      const servicesStart =
        impactAt * clampProgress((servicesTop - startY) / impactTravel);
      const servicesEnd =
        impactAt * clampProgress((servicesBottom - startY) / impactTravel);
      const servicesSpan = Math.max(0.01, servicesEnd - servicesStart);

      setPath({
        startX: startRect.left - pageRect.left + startRect.width / 2,
        startY,
        impactX: impactRect.left - pageRect.left + impactRect.width / 2,
        impactY,
        endX: endRect.left - pageRect.left + endRect.width / 2,
        endY,
        width: pageRect.width,
        worksStart:
          impactAt * clampProgress((worksTop - startY) / impactTravel),
        worksEnd:
          impactAt * clampProgress((worksBottom - startY) / impactTravel),
        servicesStart,
        servicesEnd,
        servicesExit: servicesStart + servicesSpan * 0.28,
        servicesReentry: servicesStart + servicesSpan * 0.58,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    observer.observe(start);
    observer.observe(impact);
    observer.observe(end);
    observer.observe(works);
    observer.observe(services);
    observer.observe(footer);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const rawX = useTransform(scrollYProgress, (progress) => {
    if (!path) return 0;
    const t = clampProgress(progress);
    const approachX = (time: number) => {
      const approach = time / impactAt;
      const baseX = path.startX + (path.impactX - path.startX) * approach;
      const wave = Math.sin(approach * Math.PI * 6) * Math.sin(approach * Math.PI);
      return baseX + wave * path.width * 0.16;
    };

    if (t <= path.servicesStart) return approachX(t);

    const offscreenX = path.width + 42;
    if (t <= path.servicesExit) {
      const serviceProgress =
        (t - path.servicesStart) / (path.servicesExit - path.servicesStart);
      return mix(approachX(path.servicesStart), offscreenX, serviceProgress);
    }

    if (t <= path.servicesReentry) return offscreenX;

    if (t <= impactAt) {
      const reentry = (t - path.servicesReentry) / (impactAt - path.servicesReentry);
      return mix(offscreenX, path.impactX, reentry);
    }

    if (t <= bounceEnd) {
      const bounce = (t - impactAt) / (bounceEnd - impactAt);
      return path.impactX + Math.sin(bounce * Math.PI * 2) * 5 * (1 - bounce);
    }

    const rebound = (t - bounceEnd) / (1 - bounceEnd);
    return path.impactX + (path.endX - path.impactX) * rebound;
  });

  const rawY = useTransform(scrollYProgress, (progress) => {
    if (!path) return 0;
    const t = clampProgress(progress);
    if (t <= impactAt) {
      const approach = t / impactAt;
      return path.startY + (path.impactY - path.startY) * approach;
    }

    if (t <= bounceEnd) {
      const bounce = (t - impactAt) / (bounceEnd - impactAt);
      return path.impactY - Math.sin(bounce * Math.PI) * 18;
    }

    const rebound = (t - bounceEnd) / (1 - bounceEnd);
    return path.impactY + (path.endY - path.impactY) * rebound;
  });

  const scale = useTransform(scrollYProgress, (progress) => {
    if (!path) return 0.8;
    const t = clampProgress(progress);
    const start = path.worksStart;
    const peak = (path.worksStart + path.worksEnd) / 2;
    const end = path.worksEnd;

    if (t < start) return mix(0.8, 1.15, start ? t / start : 1);
    if (t < peak) return mix(1.15, 2.6, peak > start ? (t - start) / (peak - start) : 1);
    if (t < end) return mix(2.6, 1.15, end > peak ? (t - peak) / (end - peak) : 1);
    if (t < path.servicesStart) {
      return mix(
        1.15,
        1.4,
        path.servicesStart > end ? (t - end) / (path.servicesStart - end) : 1,
      );
    }
    if (t < path.servicesExit) {
      return mix(
        1.4,
        3.35,
        (t - path.servicesStart) / (path.servicesExit - path.servicesStart),
      );
    }
    if (t < path.servicesReentry) return 3.35;
    if (t < path.servicesReentry) return 3.35;
    if (t < impactAt) {
      const reentryProgress =
        (t - path.servicesReentry) / (impactAt - path.servicesReentry);
      if (reentryProgress < 0.8) return mix(3.35, 1.2, reentryProgress / 0.8);
      return mix(1.2, 1.55, (reentryProgress - 0.8) / 0.2);
    }
    if (t < impactAt + 0.015) {
      return mix(1.55, 0.68, (t - impactAt) / 0.015);
    }
    if (t < bounceEnd) {
      return mix(0.68, 1.15, (t - impactAt - 0.015) / (bounceEnd - impactAt - 0.015));
    }
    return mix(1.15, 1, (t - bounceEnd) / (1 - bounceEnd));
  });

  const zIndex = useTransform(scrollYProgress, (progress) => {
    if (!path) return 20;
    return progress >= path.worksStart && progress <= path.worksEnd ? 0 : 20;
  });

  return (
    <motion.span
      className="scroll_ball"
      aria-hidden="true"
      style={{
        x: rawX,
        y: rawY,
        scale,
        zIndex,
        visibility: path ? "visible" : "hidden",
      }}
    />
  );
};

export default ScrollBall;
