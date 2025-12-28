import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Send, Link, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Send size={20} />, href: 'https://t.me/zdkiel7', target: "_blank" },
    { icon: <Twitter size={20} />, href: 'https://x.com/dkay_2212', target: "_blank" },
    { icon: <Link size={20} />, href: 'https://linktr.ee/zdkiel', target: "_blank" },
    { icon: <Github size={20} />, href: 'https://github.com/dineshkumar2212', target: "_blank" }
  ];

  return (
    <footer className="bg-[#222222] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-[#FF6D1F]">ZDK</span>
              <span className="text-white">_.</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Your trusted partner in crypto investment insights and premium digital services.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick Links</span>
            <nav className="space-y-2">
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-white/70 hover:text-[#FF6D1F] transition-colors"
              >
                About Us
              </button>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-white/70 hover:text-[#FF6D1F] transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-white/70 hover:text-[#FF6D1F] transition-colors"
              >
                Contact
              </button>
            </nav>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Follow Us</span>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.target}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF6D1F] transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/70">
            © {currentYear} ZDK_. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;