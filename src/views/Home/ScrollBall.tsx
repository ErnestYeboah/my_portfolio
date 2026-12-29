import { useLayoutEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

type BallPath = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  width: number;
  worksStart: number;
  worksEnd: number;
};

const clampProgress = (value: number) => Math.max(0, Math.min(value, 1));
const mix = (from: number, to: number, progress: number) =>
  from + (to - from) * progress;

const ScrollBall = () => {
  const [path, setPath] = useState<BallPath | null>(null);
  const { scrollYProgress } = useScroll();

  useLayoutEffect(() => {
    const page = document.getElementById("home-page");
    const start = document.getElementById("scroll-ball-start");
    const end = document.getElementById("scroll-ball-end");
    const works = document.querySelector<HTMLElement>(".work_section");
    if (!page || !start || !end || !works) return;

    const measure = () => {
      const pageRect = page.getBoundingClientRect();
      const startRect = start.getBoundingClientRect();
      const endRect = end.getBoundingClientRect();
      const worksRect = works.getBoundingClientRect();
      const startY = startRect.top - pageRect.top + startRect.height / 2;
      const endY = endRect.top - pageRect.top + endRect.height / 2;
      const ballTravel = Math.max(1, endY - startY);
      const worksTop = worksRect.top - pageRect.top;
      const worksBottom = worksRect.bottom - pageRect.top;

      setPath({
        startX: startRect.left - pageRect.left + startRect.width / 2,
        startY,
        endX: endRect.left - pageRect.left + endRect.width / 2,
        endY,
        width: pageRect.width,
        worksStart: clampProgress((worksTop - startY) / ballTravel),
        worksEnd: clampProgress((worksBottom - startY) / ballTravel),
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    observer.observe(start);
    observer.observe(end);
    observer.observe(works);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const rawX = useTransform(scrollYProgress, (progress) => {
    if (!path) return 0;
    const t = clampProgress(progress);
    const baseX = path.startX + (path.endX - path.startX) * t;
    const wave = Math.sin(t * Math.PI * 6) * Math.sin(t * Math.PI);
    return baseX + wave * path.width * 0.16;
  });

  const rawY = useTransform(scrollYProgress, (progress) => {
    if (!path) return 0;
    const t = clampProgress(progress);
    return path.startY + (path.endY - path.startY) * t;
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
    return mix(1.15, 1, end < 1 ? (t - end) / (1 - end) : 1);
  });

  const zIndex = useTransform(scrollYProgress, (progress) => {
    if (!path) return 20;
    return progress >= path.worksStart && progress <= path.worksEnd ? 0 : 20;
  });

  const x = useSpring(rawX, { stiffness: 120, damping: 28, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 120, damping: 28, mass: 0.45 });

  return (
    <motion.span
      className="scroll_ball"
      aria-hidden="true"
      style={{ x, y, scale, zIndex, visibility: path ? "visible" : "hidden" }}
    />
  );
};

export default ScrollBall;
