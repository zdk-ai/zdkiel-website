import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Sparkles, Lock } from 'lucide-react';

const WhyChooseUs = () => {
  const highlights = [
    {
      icon: <Shield size={36} />,
      title: 'Trust & Transparency',
      description: 'Built on a foundation of honesty and clear communication. We prioritize your trust above all else.'
    },
    {
      icon: <Award size={36} />,
      title: 'Industry Expertise',
      description: 'Years of experience in crypto markets and digital services, delivering results you can count on.'
    },
    {
      icon: <Sparkles size={36} />,
      title: 'Premium Design Quality',
      description: 'Exceptional attention to detail in every project, creating digital experiences that stand out.'
    },
    {
      icon: <Lock size={36} />,
      title: 'Secure Trading',
      description: 'Bank-level security protocols and encrypted transactions for complete peace of mind.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#222222] mb-4">
            Why Choose <span className="text-[#FF6D1F]">Us</span>
          </h2>
          <p className="text-lg text-[#222222]/70 max-w-3xl mx-auto">
            The reasons why clients trust us with their crypto and digital needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center p-6 rounded-2xl bg-[#FAF3E1] hover:bg-[#F5E7C6] transition-all duration-300"
            >
              <div className="w-20 h-20 bg-[#FF6D1F] rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-lg">
                {highlight.icon}
              </div>
              <h3 className="text-xl font-bold text-[#222222] mb-3">{highlight.title}</h3>
              <p className="text-[#222222]/70">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;