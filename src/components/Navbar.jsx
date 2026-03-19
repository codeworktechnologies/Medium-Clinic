import { Stethoscope, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const links = ['about', 'doctor', 'schedule', 'services'];

  // ✅ Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      links.forEach((link) => {
        const section = document.getElementById(link);
        if (!section) return;

        const offsetTop = section.offsetTop - 100;
        const height = section.offsetHeight;

        if (scrollY >= offsetTop && scrollY < offsetTop + height) {
          setActiveLink(link);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ✅ Close menu on link click
  const handleClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm h-20 flex items-center">
      <div className="w-full mx-auto px-4 md:px-8 flex justify-between items-center h-full gap-10">
        
        {/* Logo */}
        <div className="flex items-center gap-3 min-w-fit">
          <Stethoscope className="w-8 h-8 text-primary" />
          <span className="text-3xl font-extrabold text-gray-800 tracking-tight">
            Dental
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center h-full ml-10">
          <ul className="flex items-stretch h-full space-x-2">
            {links.map((link) => (
              <li key={link} className="h-full">
                <a
                  href={`#${link}`}
                  className={`px-6 h-full flex items-center text-sm font-semibold uppercase transition ${
                    activeLink === link
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? (
              <X className="w-7 h-7 text-gray-800" />
            ) : (
              <Menu className="w-7 h-7 text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-20 left-0 w-full bg-white shadow-md overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={handleClick}
                className={`block px-6 py-4 text-sm font-semibold uppercase transition ${
                  activeLink === link
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;