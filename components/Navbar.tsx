import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFooter = () => {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <span className={`text-2xl font-bold ${isScrolled ? 'text-primary' : 'text-white'}`}>
                MartabakGR
              </span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`navbar-link ${isScrolled ? 'navbar-link-scrolled' : 'navbar-link-transparent'}`}
              >
                Beranda
              </motion.span>
            </Link>
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`navbar-link ${isScrolled ? 'navbar-link-scrolled' : 'navbar-link-transparent'}`}
              >
                Menu
              </motion.span>
            </Link>
            <Link href="/blog">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`navbar-link ${isScrolled ? 'navbar-link-scrolled' : 'navbar-link-transparent'}`}
              >
                Blog
              </motion.span>
            </Link>
            <motion.span
              whileHover={{ scale: 1.05 }}
              onClick={scrollToFooter}
              className={`navbar-link cursor-pointer ${isScrolled ? 'navbar-link-scrolled' : 'navbar-link-transparent'}`}
            >
              Kontak
            </motion.span>
            <Link href="/order">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
              >
                Pesan Sekarang
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="block px-3 py-2 text-gray-900 font-medium hover:text-primary transition-colors"
              >
                Beranda
              </motion.span>
            </Link>
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="block px-3 py-2 text-gray-900 font-medium hover:text-primary transition-colors"
              >
                Menu
              </motion.span>
            </Link>
            <Link href="/blog">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="block px-3 py-2 text-gray-900 font-medium hover:text-primary transition-colors"
              >
                Blog
              </motion.span>
            </Link>
            <motion.span
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                scrollToFooter();
                setIsMobileMenuOpen(false);
              }}
              className="block px-3 py-2 text-gray-900 font-medium hover:text-primary transition-colors cursor-pointer"
            >
              Kontak
            </motion.span>
            <Link href="/order">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-4 bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
              >
                Pesan Sekarang
              </motion.button>
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar; 