import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCard {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

const Services: React.FC = () => {
  const services: ServiceCard[] = [
    {
      id: 1,
      title: 'Greenhouse Solutions',
      description: 'Complete greenhouse design, construction, and installation for protected farming.',
      image: '/images/service-home.webp',
      link: '#contact'
    },
    {
      id: 2,
      title: 'Agricultural Training',
      description: 'Comprehensive training programs on modern farming techniques and crop management.',
      image: '/images/service-plants.webp',
      link: '#contact'
    },
    {
      id: 3,
      title: 'Farm Development',
      description: 'Complete farm planning, irrigation systems, and agricultural infrastructure development.',
      image: '/images/service-landscaping.webp',
      link: '#contact'
    },
    {
      id: 4,
      title: 'Consulting Services',
      description: 'Expert agricultural consulting for crop selection, pest control, and farm management.',
      image: '/images/service-public.webp',
      link: '#contact'
    }
  ];

  return (
    <section className="section-padding bg-white" id="services">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-greenDeep mb-6">
            Our Agricultural Services
          </h2>
          <p className="text-lg leading-relaxed text-mutedGray max-w-2xl mx-auto">
            From small-scale greenhouse projects to large commercial farms, 
            we offer comprehensive agricultural solutions tailored to every farming need and budget.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-lg shadow-elev hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.title} - Professional agricultural and farming services`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-dark opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Arrow Icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-greenSoft group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Service Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-greenSoft transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-base leading-relaxed text-cream/90">
                  {service.description}
                </p>
              </div>

              {/* Hover Link Overlay */}
              <a
                href={service.link}
                className="absolute inset-0 z-10 focus:outline-none focus:ring-2 focus:ring-greenSoft focus:ring-offset-2 focus:ring-offset-white"
                aria-label={`Learn more about ${service.title} services`}
              >
                <span className="sr-only">Learn more about {service.title}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-lg text-mutedGray mb-6">
            Ready to start your agricultural project?
          </p>
          <button className="btn-primary">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;