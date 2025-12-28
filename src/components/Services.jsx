import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Repeat, Globe, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <TrendingUp size={40} />,
      title: 'Crypto Investment Insights',
      description: 'Expert market analysis, portfolio strategies, and real-time insights to help you make informed investment decisions in the volatile crypto market.',
      color: '#FF6D1F'
    },
    {
      icon: <Repeat size={40} />,
      title: 'OTC Crypto Trading',
      description: 'Secure, private over-the-counter cryptocurrency trading services with competitive rates and personalized support for large-volume transactions.',
      color: '#222222'
    },
    {
      icon: <Globe size={40} />,
      title: 'Website Development',
      description: 'Custom, responsive websites built with modern technologies. From landing pages to complex web applications, we deliver premium digital experiences.',
      color: '#FF6D1F'
    },
    {
      icon: <Palette size={40} />,
      title: 'Social Media Content Design',
      description: 'Eye-catching, on-brand social media content that engages your audience and elevates your digital presence across all platforms.',
      color: '#222222'
    }
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF3E1]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#222222] mb-4">
            Our <span className="text-[#FF6D1F]">Services</span>
          </h2>
          <p className="text-lg text-[#222222]/70 max-w-3xl mx-auto">
            Comprehensive solutions tailored to your needs in the digital economy
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div 
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: service.color }}
              >
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#222222] mb-4">{service.title}</h3>
              <p className="text-[#222222]/70 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;