import { serviceGroups } from "../../utils/skillsData";
import ServiceCard from "../Home/ServiceCard";

const SkillsSection = () => {
  return (
    <section
      id="services"
      className="services_page grid_surface mt-(--padding!)"
      aria-label="Services and skills"
    >
      <p data-aos="fade-up" className="about_section__eyebrow">
        TOOLBOX
      </p>
      <h2 className="mb-4">SKILLS / TOOLS</h2>
      <div className="services_grid">
        {serviceGroups.map((group) => (
          <ServiceCard group={group} key={group.number} />
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
