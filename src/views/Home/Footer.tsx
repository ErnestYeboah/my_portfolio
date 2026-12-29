import { Link } from "react-router-dom";
import { BiLogoGmail } from "react-icons/bi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import "./footer.css";

const Footer = () => (
  <footer id="contact" className="portfolio_footer">
    <div className="footer_topline">
      <p>
        Tell me what you’re building and who you want to reach. I’d love to help
        bring it to life.
      </p>
      <nav aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/#services">Services</Link>
        <Link to="/about">About</Link>
      </nav>
    </div>

    <a className="footer_talk" href="mailto:yeboahernest246@gmail.com">
      <span className="footer_talk_label">
        Let’s talk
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

export default Footer;
