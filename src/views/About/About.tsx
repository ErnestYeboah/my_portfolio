import Navbar from "../../components/Navbar";
import "./about.css";
import "../Home/home.css";
import SkillsSection from "./SkillsSection";
import Footer from "../Home/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <main className="about_page">
        <section className="about_intro">
          <div className=" grid max-[992px]:pr-(--padding) pl-(--padding) gap-5">
            <p data-aos="fade-up" className="about_intro__eyebrow">
              About Me
            </p>
            <h1 data-aos="fade-up" data-aos-delay="100" className="text-4xl ">
              Building thoughtful digital products for{" "}
              <span className="text-(--accent-color)">web and mobile</span>.
            </h1>
            <p data-aos="fade-up" data-aos-delay="200">
              I am Ernest Yeboah, a fullstack and web developer who also builds
              mobile experiences with Flutter. I enjoy turning ideas into clean,
              usable, and scalable products with modern frontend tools like
              React, Vue, and Tailwind, backed by Node and Express on the server
              side.
            </p>
            <p data-aos="fade-up" data-aos-delay="300">
              My focus is on creating interfaces that feel intuitive, systems
              that remain maintainable as they grow, and products that balance
              performance with strong visual polish.
            </p>
          </div>

          <div>
            <figure>
              <img
                src="/images/profile.png"
                className="h-[inherit] object-top"
                alt="my image"
              />
            </figure>
          </div>
        </section>

        <SkillsSection />

        <section className="about_section grid_surface">
          <div className="about_section__heading">
            <div>
              <p data-aos="fade-up" className="about_section__eyebrow">
                Beyond Code
              </p>
              <h2 data-aos="fade-up" data-aos-delay="100">
                INTERESTS / HOBBIES
              </h2>
            </div>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="about_section__summary"
            >
              Outside development, I enjoy creative and reflective hobbies that
              keep me curious, observant, and inspired.
            </p>
          </div>

          <div className="about_grid about_grid--three">
            <article
              data-aos="zoom-in-up"
              className="about_card about_interest"
            >
              <p className="about_interest__label">Entertainment</p>
              <h3 className="about_interest__title">Video games and movies</h3>
              <p className="about_interest__text">
                I enjoy interactive storytelling, cinematic experiences, and the
                design choices that make digital worlds memorable.
              </p>
            </article>

            <article
              data-aos="zoom-in-up"
              data-aos-delay="100"
              className="about_card about_interest"
            >
              <p className="about_interest__label">Learning</p>
              <h3 className="about_interest__title">Podcasts and reading</h3>
              <p className="about_interest__text">
                I like ideas that expand perspective, whether through tech,
                creativity, productivity, or thoughtful conversations.
              </p>
            </article>

            <article
              data-aos="zoom-in-up"
              data-aos-delay="200"
              className="about_card about_interest"
            >
              <p className="about_interest__label">Creativity</p>
              <h3 className="about_interest__title">
                Drawing and visual exploration
              </h3>
              <p className="about_interest__text">
                Drawing helps me stay connected to composition, observation, and
                the visual side of design that also influences my UI work.
              </p>
            </article>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default About;
