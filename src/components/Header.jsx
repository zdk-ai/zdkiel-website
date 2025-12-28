import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [{
    name: 'Home',
    id: 'hero'
  }, {
    name: 'About',
    id: 'about'
  }, {
    name: 'Services',
    id: 'services'
  }, {
    name: 'Why Us',
    id: 'why-choose-us'
  }, {
    name: 'Contact',
    id: 'contact'
  }];

  // Fix: Ensure background is visible if scrolled OR if mobile menu is open
  // Also handle dark mode background
  const headerBgClass = (isScrolled || isMobileMenuOpen) 
    ? 'bg-white dark:bg-[#1E1E1E] shadow-lg' 
    : 'bg-transparent';

  const textColorClass = (isScrolled || isMobileMenuOpen)
    ? 'text-[#222222] dark:text-white'
    : 'text-[#222222] dark:text-white'; // Always visible

  return (
    <motion.header 
      initial={{ y: -100 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.5 }} 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            className="text-2xl font-bold cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <span className="text-[#FF6D1F]">ZDK</span>
            <span className={`transition-colors duration-300 ${isScrolled || isMobileMenuOpen ? 'text-[#222222] dark:text-white' : 'text-[#222222] dark:text-white'}`}>_.</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.button 
                key={link.id} 
                onClick={() => scrollToSection(link.id)} 
                className={`${textColorClass} hover:text-[#FF6D1F] dark:hover:text-[#FF6D1F] font-medium transition-colors duration-200 relative group`} 
                whileHover={{ y: -2 }} 
                initial={{ opacity: 0, y: -20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: index * 0.1 }}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6D1F] group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            ))}
            
            {/* Theme Toggle Button (Desktop) */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full ${isScrolled ? 'bg-gray-100 dark:bg-[#2A2A2A]' : 'bg-white/50 dark:bg-black/20'} text-[#222222] dark:text-yellow-400 transition-colors`}
              aria-label="Toggle Dark Mode"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </motion.button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full ${isScrolled || isMobileMenuOpen ? 'bg-gray-100 dark:bg-[#2A2A2A]' : 'bg-white/50 dark:bg-black/20'} text-[#222222] dark:text-yellow-400 transition-colors`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className={`${textColorClass} focus:outline-none`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }} 
              className="md:hidden mt-4 pb-4 space-y-4 overflow-hidden"
            >
              {navLinks.map(link => (
                <button 
                  key={link.id} 
                  onClick={() => scrollToSection(link.id)} 
                  className={`block w-full text-left ${textColorClass} hover:text-[#FF6D1F] dark:hover:text-[#FF6D1F] font-medium py-2 transition-colors duration-200 border-b border-gray-100 dark:border-gray-800 last:border-0`}
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};
export default Header;