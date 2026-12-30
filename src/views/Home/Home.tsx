import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import SocialLinks from "../../components/SocialLinks";
import "./home.css";
import WorksWrapper from "./WorksWrapper";
import Services from "./Services";
import Footer from "./Footer";
import ScrollBall from "./ScrollBall";
import Button from "../../components/Button";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== "#contact" && location.hash !== "#services") return;

    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;

    const timeoutId = window.setTimeout(() => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [location.hash]);

  return (
    <div id="home-page" className="home_page">
      <Navbar />
      <div className="hero_section">
        <div>
          <h1 className="text-4xl my-4 ">
            <span className="text-(--accent-color)">FULLSTACK</span> DEVELOPER
            <span
              id="scroll-ball-start"
              className="scroll_ball_start"
              aria-hidden="true"
            />
          </h1>
          <p>
            A Full-Stack Developer with professional experience building
            responsive and interactive web applications using Vue.js, React.js,
            JavaScript, and TypeScript, I have experience in frontend
            architecture, state management, API integration, and developing
            user-focused applications and also hands-on experience building
            backend applications and RESTful APIs using Node.js and Express.js.
          </p>
          <Button />
        </div>
        <figure data-aos="fade-up-left" className="mt-4">
          <img src="/images/profile.png" alt="profile_image" />
        </figure>
        <SocialLinks />
      </div>
      <WorksWrapper />
      <Services />

      <Footer />
      <ScrollBall />
    </div>
  );
};

export default Home;
