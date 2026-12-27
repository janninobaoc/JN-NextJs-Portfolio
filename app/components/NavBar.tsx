'use client';

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { ExternalLink, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const navItems = [
    { href: "#Home", label: "HOME" },
    { href: "#About", label: "ABOUT" },
    { href: "#Experience", label: "PROJECTS" },
    { href: "#Portfolio", label: "EXPERTISE" },
    { href: "#Contact", label: "CONTACT" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems
        .map((item) => {
          const section = document.querySelector(item.href);
          if (section) {
            return {
              id: item.href.replace("#", ""),
              offset: (section as HTMLElement).offsetTop - 100,
              height: (section as HTMLElement).offsetHeight,
            };
          }
          return null;
        })
        .filter(Boolean);

      const currentPosition = window.scrollY;
      const active = sections.find(
        (section: any) =>
          currentPosition >= section.offset &&
          currentPosition < section.offset + section.height
      );

      if (active) setActiveSection(active.id);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      const top = (section as HTMLElement).offsetTop - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${isOpen
        ? isDark
          ? "bg-black/90"
          : "bg-white/90"
        : scrolled
          ? isDark
            ? "bg-black/50 backdrop-blur-xl"
            : "bg-white/50 backdrop-blur-xl"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto px-[5%] sm:px-[5%] lg:px-[10%]">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <a
              href="#Home"
              onClick={(e) => scrollToSection(e, "#Home")}
              className={`flex items-center text-xl font-bold bg-clip-text text-transparent ${isDark
                ? "bg-gradient-to-r from-white via-blue-100 to-purple-200"
                : "bg-gradient-to-r from-black via-gray-600 to-gray-800"
                }`}
            >
              <img src="/img/profiles/profile6.png" alt="Logo" className="w-6 h-6 rounded-full" />
              JN
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:block">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="group relative px-1 py-2 text-sm font-medium"
                >
                  <span
                    className={`relative z-10 transition-colors duration-300 ${activeSection === item.href.substring(1)
                      ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent font-semibold"
                      : isDark
                        ? "text-gray-200 group-hover:text-white"
                        : "text-gray-800 group-hover:text-black"
                      }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] transform origin-left transition-transform duration-300 ${activeSection === item.href.substring(1)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                      }`}
                  />
                </a>
              ))}
              <ThemeToggle />
              <a
                href="/resume/jan-nino-baoc.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full border border-gray-600 px-6 text-sm tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${isDark
                    ? "text-white"
                    : "text-gray-900"
                  }`}
              >
                <ExternalLink className="h-4 w-4" />
                VIEW RESUME
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`relative flex h-10 w-10 items-center justify-center ${isDark ? "text-gray-200 hover:text-white" : "text-gray-800 hover:text-black"
                } transition-transform duration-300 ease-in-out ${isOpen ? "rotate-90 scale-125" : "rotate-0 scale-100"
                }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
      >
        <div className="px-4 py-6 space-y-4">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`block px-4 py-3 text-lg font-medium transition-all duration-300 ease ${activeSection === item.href.substring(1)
                ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent font-semibold"
                : isDark
                  ? "text-gray-200 hover:text-white"
                  : "text-gray-800 hover:text-black"
                }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                transform: isOpen ? "translateX(0)" : "translateX(50px)",
                opacity: isOpen ? 1 : 0,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
