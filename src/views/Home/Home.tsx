import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import SocialLinks from "../../components/SocialLinks";
import "./home.css";
import WorksWrapper from "./WorksWrapper";
import { FaFilePdf } from "react-icons/fa";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== "#contact") return;

    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    const timeoutId = window.setTimeout(() => {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [location.hash]);

  return (
    <>
      <Navbar />
      <div className="hero_section">
        <div>
          <h1 className="text-4xl max-[992px]:text-center font-medium my-4 ">
            <span className="text-(--accent-color)">FULLSTACK</span> DEVELOPER
          </h1>
          <p>
            A Full-Stack Developer with professional experience building
            responsive and interactive web applications using Vue.js, React.js,
            JavaScript, and TypeScript, I have experience in frontend
            architecture, state management, API integration, and developing
            user-focused applications and also hands-on experience building
            backend applications and RESTful APIs using Node.js and Express.js.
          </p>
        </div>
        <figure data-aos="fade-up-left" className="mt-4">
          <img src="/images/profile.png" alt="profile_image" />
        </figure>
        <SocialLinks />
      </div>
      <WorksWrapper />

      <footer id="contact" className="p-(--padding) shapedividers_com-6349">
        <h1
          data-aos="fade-up"
          data-aos-duration="2000"
          className="text-7xl max-[992px]:text-4xl text-wrap mb-10 text-center font-medium"
        >
          LET'S BUILD SOMETHING TOGETHER
        </h1>
        <div className="flex justify-center mb-10  items-center gap-3">
          <button className="btn-12 px-[1.2rem] py-2">
            <span>
              {" "}
              <a
                className="gmail_link"
                rel="noopener noreferrer"
                target="_blank"
                href="mailto:yeboahernest246@gmail.com"
              >
                Send a message
              </a>
            </span>
          </button>

          <button className="outline outline-(--accent-color) px-[1.2rem] rounded-(--radius) py-2 hover:scale-105 transition duration-200">
            <a
              rel="noopener noreferrer"
              target="_blank"
              href="/images/Ernest_Yeboah_Resume.pdf"
              className="text-center   flex items-center gap-2 "
            >
              <FaFilePdf className="text-red-500" /> View My Resume
            </a>
          </button>
        </div>
        <SocialLinks />
      </footer>
    </>
  );
};

export default Home;
