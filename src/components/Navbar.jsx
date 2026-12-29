import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import SoundToggle from './SoundToggle';

const LINKS = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['myprojects', 'Projects'],
  ['certificates', 'Certificates'],
  ['collaborate', 'Collaborate'],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');

  // Tandai section yang lagi dilihat
  useEffect(() => {
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let current = '';
      LINKS.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      });
      setActive(atBottom ? LINKS[LINKS.length - 1][0] : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fungsi buat scroll mulus ke section tertentu berdasarkan ID
  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="border-b-4 border-black bg-white px-6 py-4 flex justify-between items-center relative z-50 sticky top-0">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold uppercase tracking-wider">
        YEPTA FJ
      </Link>

      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-1 justify-end items-center gap-3 mr-3 font-bold text-base">
        {LINKS.map(([id, label]) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`px-3 py-1 uppercase border-2 ${active === id ? 'bg-neo-yellow border-black' : 'border-transparent hover:text-neo-pink'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
      <SoundToggle />

      {/* Mobile Hamburger Button */}
      <button 
        className="lg:hidden border-2 border-black p-1 bg-neo-yellow shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b-4 border-black flex flex-col p-6 gap-4 font-bold lg:hidden">
          {LINKS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`border-b-2 border-black pb-2 text-xl text-left uppercase ${active === id ? 'bg-neo-yellow px-2' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}