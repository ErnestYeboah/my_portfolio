import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/#contact");
      return;
    }

    event.preventDefault();
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleServicesClick(event: React.MouseEvent<HTMLAnchorElement>) {
    setMenuOpen(false);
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
    <nav className="navbar">
      <div className="navbar_topline">
        <Link
          className="navbar_brand"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          ERNEST YEBOAH
        </Link>
        <button
          className={`navbar_menu_button${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`navlinks${menuOpen ? " is-open" : ""}`}
        id="site-navigation"
      >
        <Link
          data-aos-delay="300"
          data-aos="fade-up"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          HOME
        </Link>
        <Link
          data-aos-delay="400"
          data-aos="fade-up"
          to="/about"
          onClick={() => setMenuOpen(false)}
        >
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
