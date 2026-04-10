import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_INFO } from '../constants';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Products', path: '/products' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4',
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-brand-red p-1.5 rounded-lg">
            <div className="bg-white p-0.5 rounded-sm">
              <img src="https://picsum.photos/seed/logo/100/100" alt="Logo" className="w-8 h-8 object-contain" />
            </div>
          </div>
          <span className={cn(
            "font-display font-extrabold text-xl tracking-tighter uppercase",
            scrolled ? "text-brand-dark" : "text-white"
          )}>
            Hit Electricals
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'font-medium transition-colors hover:text-brand-mustard',
                location.pathname === link.path 
                  ? 'text-brand-mustard border-b-2 border-brand-mustard' 
                  : scrolled ? 'text-brand-dark' : 'text-white'
              )}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-full font-bold hover:bg-green-600 transition-all transform hover:scale-105"
          >
            <MessageCircle size={20} />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("md:hidden p-2", scrolled ? "text-brand-dark" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'text-lg font-semibold py-2 border-b border-gray-100',
                  location.pathname === link.path ? 'text-brand-mustard' : 'text-brand-dark'
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}`}
              className="flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-xl font-bold mt-2"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
