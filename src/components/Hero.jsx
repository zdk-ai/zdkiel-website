import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="space-y-6">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="inline-flex items-center gap-2 bg-[#F5E7C6] px-4 py-2 rounded-full">
              <TrendingUp className="text-[#FF6D1F]" size={20} />
              <span className="text-[#222222] font-medium">Early insight. Asymmetric returns.</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#222222] leading-tight">
              Navigate the <span className="text-[#FF6D1F]">Crypto Future</span> with Confidence
            </h1>

            <p className="text-lg text-[#222222]/70 leading-relaxed">
              Expert crypto investment insights, secure OTC trading, and premium digital services to elevate your business in the digital economy.
            </p>

            <motion.div whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <Button onClick={scrollToContact} className="bg-[#FF6D1F] hover:bg-[#FF6D1F]/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group">
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.3
        }} className="relative">
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img className="w-full h-full object-cover" alt="Modern cryptocurrency trading and digital services dashboard" src="https://images.unsplash.com/photo-1593630363221-fd977445c8e7" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/50 to-transparent"></div>
            </div>
            
            <motion.div animate={{
            y: [0, -10, 0]
          }} transition={{
            duration: 3,
            repeat: Infinity
          }} className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="text-[#222222] font-bold text-2xl">24/7</div>
              <div className="text-[#222222]/70">Support</div>
            </motion.div>

            <motion.div animate={{
            y: [0, 10, 0]
          }} transition={{
            duration: 3,
            repeat: Infinity,
            delay: 0.5
          }} className="absolute -top-6 -right-6 bg-[#FF6D1F] p-6 rounded-2xl shadow-xl">
              <div className="text-white font-bold text-2xl">Many</div>
              <div className="text-white/90">Happy Clients</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;