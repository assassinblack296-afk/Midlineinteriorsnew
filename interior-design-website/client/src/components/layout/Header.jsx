import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { cn } from '../../utils/helpers';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className={cn(
              'w-10 h-10 rounded-lg flex items-center justify-center font-serif text-xl font-bold transition-colors',
              isScrolled ? 'bg-primary-600 text-white' : 'bg-white text-primary-700'
            )}>
              L
            </div>
            <div className="hidden sm:block">
              <h1 className={cn(
                'font-serif text-xl font-bold transition-colors',
                isScrolled ? 'text-secondary-900' : 'text-white'
              )}>
                Luxe Interiors
              </h1>
              <p className={cn(
                'text-xs transition-colors',
                isScrolled ? 'text-secondary-500' : 'text-white/80'
              )}>
                Premium Design Studio
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary-500 relative group',
                  isScrolled
                    ? location.pathname === link.href
                      ? 'text-primary-600'
                      : 'text-secondary-700'
                    : location.pathname === link.href
                      ? 'text-white'
                      : 'text-white/90'
                )}
              >
                {link.name}
                <span className={cn(
                  'absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full',
                  isScrolled ? 'bg-primary-500' : 'bg-white'
                )} />
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+919497476666"
              className={cn(
                'flex items-center space-x-2 text-sm font-medium transition-colors',
                isScrolled ? 'text-secondary-700' : 'text-white'
              )}
            >
              <Phone className="w-4 h-4" />
              <span>+91 94974 76666</span>
            </a>
            <Link
              to="/contact"
              className={cn(
                'px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                isScrolled
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-white text-primary-700 hover:bg-white/90'
              )}
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors',
              isScrolled
                ? 'text-secondary-700 hover:bg-secondary-100'
                : 'text-white hover:bg-white/10'
            )}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-secondary-100"
          >
            <div className="container-custom py-4">
              <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={cn(
                      'px-4 py-3 rounded-lg text-base font-medium transition-colors',
                      location.pathname === link.href
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-secondary-700 hover:bg-secondary-50'
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 pt-4 border-t border-secondary-100">
                <a
                  href="tel:+919497476666"
                  className="flex items-center space-x-2 px-4 py-3 text-secondary-700"
                >
                  <Phone className="w-5 h-5" />
                  <span>+91 94974 76666</span>
                </a>
                <Link
                  to="/contact"
                  className="block mx-4 mt-2 px-4 py-3 bg-primary-600 text-white text-center rounded-lg font-medium"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
