import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
      <div className="hidden md:flex items-center gap-8 font-bold text-lg">
        <button 
          onClick={() => scrollToSection('myprojects')} 
          className="hover:text-neo-pink transition-colors text-left uppercase"
        >
          My Projects
        </button>
        <button 
          onClick={() => scrollToSection('collaborate')} 
          className="hover:text-neo-pink transition-colors text-left uppercase"
        >
          Collaborate
        </button>
      </div>

      {/* Mobile Hamburger Button */}
      <button 
        className="md:hidden border-2 border-black p-1 bg-neo-yellow shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b-4 border-black flex flex-col p-6 gap-4 font-bold md:hidden">
          <button 
            onClick={() => scrollToSection('myprojects')} 
            className="border-b-2 border-black pb-2 text-xl text-left uppercase"
          >
            My Projects
          </button>
          <button 
            onClick={() => scrollToSection('collaborate')} 
            className="border-b-2 border-black pb-2 text-xl text-left uppercase"
          >
            Collaborate
          </button>

        </div>
      )}
    </nav>
  );
}