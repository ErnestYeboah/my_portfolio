import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (location.pathname !== "/") {
      navigate("/#contact");
      return;
    }

    event.preventDefault();

    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleServicesClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (location.pathname !== "/") {
      navigate("/#services");
      return;
    }

    event.preventDefault();

    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <nav className="navbar  px-(--padding) py-(--padding-min) flex items-center justify-between border-b border-b-gray-200 sticky top-0 w-full bg-gray-100! z-50">
      <h4 className="text-2xl">ERNEST YEBOAH</h4>
      <div className="navlinks flex gap-4 ">
        <Link data-aos-delay="300" data-aos="fade-up" to="/">
          HOME
        </Link>
        <Link data-aos-delay="400" data-aos="fade-up" to="/about">
          ABOUT
        </Link>
        <Link
          data-aos-delay="450"
          data-aos="fade-up"
          to="/#services"
          onClick={handleServicesClick}
        >
          SERVICES
        </Link>
        <Link
          data-aos-delay="500"
          data-aos="fade-up"
          to="/#contact"
          onClick={handleContactClick}
        >
          CONTACT
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
