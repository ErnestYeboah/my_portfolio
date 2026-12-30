import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { BiLogoGmail } from "react-icons/bi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./footer.css";

const HangingK = () => {
  const [dropped, setDropped] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress >= 0.99999) {
      if (timeoutRef.current === null) {
        timeoutRef.current = window.setTimeout(() => setDropped(true), 500);
      }
      return;
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setDropped(false);
  });

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  return (
    <motion.span
      className="footer_k_letter"
      animate={
        dropped
          ? {
              y: ["0em", "0.52em", "0.3em", "0.48em", "0.42em"],
              rotate: [0, -10, 6, -5, -4],
              scale: [1, 1.06, 0.98, 1.02, 1],
            }
          : { y: "0em", rotate: 0, scale: 1 }
      }
      transition={
        dropped
          ? {
              duration: 0.62,
              times: [0, 0.16, 0.36, 0.62, 1],
              ease: ["easeIn", "easeOut", "easeInOut", "easeOut"],
            }
          : { type: "spring", stiffness: 190, damping: 18, mass: 0.65 }
      }
      style={{ transformOrigin: "center top" }}
    >
      k
      <span
        id="scroll-ball-impact"
        className="footer_ball_impact"
        aria-hidden="true"
      />
    </motion.span>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="portfolio_footer">
      <div className="footer_topline">
        <p>
          Tell me what you’re building and who you want to reach. I’d love to
          help bring it to life.
        </p>
        <nav aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>

      <a className="footer_talk" href="mailto:yeboahernest246@gmail.com">
        <span className="footer_talk_label">
          Let’s tal
          <HangingK />
          <span
            id="scroll-ball-end"
            className="footer_ball_target"
            aria-hidden="true"
          />
        </span>
        <span className="footer_arrow" aria-hidden="true">
          ↗
        </span>
      </a>

      <div className="footer_meta">
        <a className="footer_contact" href="mailto:yeboahernest246@gmail.com">
          <BiLogoGmail aria-hidden="true" />
          yeboahernest246@gmail.com
        </a>
        <span>FULL-STACK DEVELOPER · GHANA</span>
        <div className="footer_socials">
          <a
            href="https://github.com/ErnestYeboah"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub aria-hidden="true" />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ernest-kwame-yeboah-93303b304"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer_watermark" aria-hidden="true">
        ERNEST YEBOAH
      </div>
    </footer>
  );
};

export default Footer;
