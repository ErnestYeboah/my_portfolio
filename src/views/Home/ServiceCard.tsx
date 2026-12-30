import type { Service } from "../../utils/skillsData";

const ServiceCard = ({ group }: { group: Service }) => {
  return (
    <article className="service_card card" key={group.number}>
      <div className="shine" aria-hidden="true" />
      <div className="background" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span className={`tile tile-${index + 1}`} key={index} />
        ))}
      </div>
      <span className="line line-1" aria-hidden="true" />
      <span className="line line-2" aria-hidden="true" />
      <span className="line line-3" aria-hidden="true" />
      <span className="line line-4" aria-hidden="true" />
      <div className="service_card_top">
        <span className="service_number">{group.number}</span>
        <span className="service_rule" aria-hidden="true" />
      </div>
      <h2>{group.title}</h2>
      <p className="service_summary">{group.summary}</p>
      <ul className="service_skills" aria-label={`${group.title} skills`}>
        {group.skills.map((skill) => (
          <li className="chips" key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ServiceCard;
