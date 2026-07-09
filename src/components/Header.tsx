import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 text-bca font-bold text-xl group">
          <div className="bg-bca text-white p-2 rounded-lg group-hover:bg-bca-light transition-colors">
            <Code2 size={24} />
          </div>
          <span className="tracking-tight">Shafar Nugroho</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-bca transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-bca text-white px-5 py-2.5 rounded-full hover:bg-bca-light transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Contact Me
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-slate-600 hover:text-bca transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 flex flex-col py-4 px-6 gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-slate-600 font-medium hover:text-bca transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-bca text-white px-5 py-3 rounded-xl text-center font-medium shadow-sm" onClick={() => setIsMenuOpen(false)}>
            Contact Me
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
