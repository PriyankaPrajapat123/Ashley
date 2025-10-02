"use client";

import React, { useState,useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [logoWhite, setLogoWhite] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navLinks = [
    {
      name: "Homepage",
      children: [
        { name: "Landing page", path: "/home-1" },
        { name: "Personal", path: "/home-2" },
        { name: "Portfolio slider", path: "/portfolio-3" },
      ],
    },
    {
      name: "Portfolio",
      children: [
        { name: "Grid type 1", path: "/portfolio-1" },
        { name: "Grid type 2", path: "/portfolio-2" },
        { name: "Slider", path: "/portfolio-3" },
      ],
    },
    {
      name: "Services",
      children: [
        { name: "Services List", path: "/services" },
        { name: "Single service", path: "/service" },
      ],
    },
    {
      name: "Newsletter",
      children: [
        { name: "Blog List", path: "/blog" },
        { name: "Publication", path: "/publication" },
      ],
    },
    {
      name: "Other pages",
      children: [
        { name: "Team", path: "/team" },
        { name: "Contact", path: "/contact" },
        { name: "404", path: "/404" },
      ],
    },
  ];

useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll<HTMLElement>("section");
      const scrollY = window.scrollY + 1; // adjust for navbar height

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollY >= top && scrollY < top + height) {
          setLogoWhite(section.dataset.bg === "dark");
        }
      });


      // 🔹 Show back-to-top button if scroll > 200
      if (window.scrollY > 200) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    
    };


    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // check on page load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

const pageNames: Record<string, string> = {
    "/": "Homepage",
    "/services": "Services",
    "/about": "About",
    "/contact": "Contact",
  };

  // if not found, fallback to "Otherpage"
  const pageName = pageNames[pathname] || "Otherpage";


  return (
    <>
      <section className={`navbarSection ${menuOpen ? "active" : ""}`}>
        <nav className="navbar ">
          <div className="navbarContent">
            {/* Logo */}
            <Link href="/" className=" logo">
              A.
            </Link>

            {/* Menu Button */}
            <div
              className={`menubtn ${menuOpen ? "active" : ""}`}
              onClick={() => {
                setMenuOpen(!menuOpen);
                setOpenDropdown(null); // close dropdowns when toggling menu
              }}
            >
              <span></span>
            </div>
          </div>

         

        </nav>

        {/* Links (only visible if menu is open) */}
        {menuOpen && (
          <div className="container">
            <div className="row">
              <div className="col-xl-5">
                <div className="menuitems">
                  <ul className="navbar-nav">
                    {navLinks.map((link) => (
                      <li
                        key={link.name}
                        className={`nav-item dropdown ${openDropdown === link.name ? "show" : ""
                          }`}
                      >
                        {/* Parent dropdown toggle */}
                        <a href="#"
                          className="nav-link dropdown-toggle btn btn-link"
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === link.name ? null : link.name
                            )
                          }
                        >
                          {link.name}
                        </a>

                        {/* Dropdown menu */}
                        <ul
                          className={`dropdown-menu ${openDropdown === link.name ? "show" : ""
                            }`}
                        >
                          {link.children.map((child) => (
                            <li key={child.name}>
                              <Link
                                href={child.path}
                                className={`dropdown-item ${pathname === child.path ? "active fw-bold" : ""
                                  }`}
                                onClick={() => {
                                  setMenuOpen(false);
                                  setOpenDropdown(null);
                                }}
                              >
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>



      <div className="navbarframe">
        <nav className="navbar  mil-frame">
          <div className=" navbarContent">
            {/* <Link href="/" className="  logo">
              A.
            </Link> */}
   <Link
        href="/"
       className={`logo ${logoWhite ? "logo-white" : "logo-black"}`}
      >
        A.
      </Link>
            {/* Menu Button */}
            <div
              className={`menubtn ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className={` ${logoWhite ? "toggle-white" : "toggle-black"}`}></span>
            </div>


          </div>
           <div className="mil-frame-bottom">
            <div className="mil-current-page"><a href="#."  className={`${logoWhite ? "logo-white" : "logo-black"}`}>  {pageName}</a></div>
           
           {showBackToTop && (
            <div className="mil-back-to-top">
              <a href="#top" className={`${logoWhite ? "logo-white" : "logo-black"}`} >
                <span className="mr-15 ">Back to top</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mil-arrow mil-dark">
                  <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z"></path>
                </svg></a>
            </div>)}
          </div>
        </nav>
      </div>
    </>


  );
};

export default Navbar;
