
import React from 'react';
import { REGULATORY_SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Core Regulatory Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Access our integrated modules designed to streamline the entire regulatory lifecycle 
            from product development to market monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REGULATORY_SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-nafdac-green/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-gray-50 text-nafdac-green rounded-xl flex items-center justify-center mb-6 group-hover:bg-nafdac-green group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight group-hover:text-nafdac-green transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm mb-6 flex-grow">
                {service.description}
              </p>
              <button className="flex items-center gap-2 text-nafdac-green font-bold text-sm uppercase tracking-wider group-hover:gap-3 transition-all">
                Start Process <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
