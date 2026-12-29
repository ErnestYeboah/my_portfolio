import { serviceGroups } from "../../utils/skillsData";
import ServiceCard from "./ServiceCard";
import "./services.css";

const Services = () => (
  <section
    id="services"
    className="services_page grid_surface"
    aria-label="Services and skills"
  >
    <h2 className="mb-4">SERVICES</h2>
    <div className="services_grid">
      {serviceGroups.map((group) => (
        <ServiceCard group={group} key={group.number} />
      ))}
    </div>
  </section>
);

export default Services;
