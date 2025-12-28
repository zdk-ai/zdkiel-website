import React from 'react';
import { motion } from 'framer-motion';
import { Target, Shield, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: 'Our Mission',
      description: 'Empowering businesses and individuals to navigate the crypto landscape with confidence and expertise.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Security First',
      description: 'Industry-leading security protocols ensure your investments and data remain protected at all times.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Innovation',
      description: 'Cutting-edge solutions that combine crypto expertise with premium digital services for maximum impact.'
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#222222] mb-4">
            About <span className="text-[#FF6D1F]">ZDK</span>
          </h2>
          <p className="text-lg text-[#222222]/70 max-w-3xl mx-auto">
            We're a forward-thinking company dedicated to bridging the gap between traditional business and the digital economy. Our comprehensive suite of services combines crypto expertise with premium digital solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-[#FAF3E1] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#FF6D1F] rounded-xl flex items-center justify-center text-white mb-6">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#222222] mb-4">{value.title}</h3>
              <p className="text-[#222222]/70 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;