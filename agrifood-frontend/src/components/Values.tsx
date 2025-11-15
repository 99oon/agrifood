import React from 'react';
import { Sprout, Users, Award, Shield } from 'lucide-react';

const Values: React.FC = () => {
  const values = [
    {
      icon: <Sprout className="w-8 h-8 text-greenSoft" />,
      title: 'Sustainable Farming',
      description: 'Eco-friendly agricultural practices that maximize yield while protecting the environment.'
    },
    {
      icon: <Users className="w-8 h-8 text-greenSoft" />,
      title: 'Expert Consultation',
      description: 'Professional guidance from certified agricultural engineers with 10+ years experience.'
    },
    {
      icon: <Award className="w-8 h-8 text-greenSoft" />,
      title: 'Quality Assurance',
      description: 'Premium equipment and materials backed by comprehensive technical support.'
    },
    {
      icon: <Shield className="w-8 h-8 text-greenSoft" />,
      title: 'Reliable Support',
      description: 'Complete after-sales service and ongoing agricultural consulting for your success.'
    },
  ];

  return (
    <section className="section-padding bg-cream" id="about">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src="/images/portrait-800.webp"
                alt="Beautiful garden landscape with lush greenery and natural stone pathways"
                className="w-full h-[600px] object-cover rounded-2xl shadow-elev"
              />
              {/* Optional overlay for better text contrast if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          {/* Right Column - Values Grid */}
          <div className="order-1 lg:order-2">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-semibold text-greenDeep mb-4">
                  Why Choose AgriFood Solutions
                </h2>
                <p className="text-lg leading-relaxed text-mutedGray">
                  We provide comprehensive agricultural solutions that combine modern technology, 
                  sustainable practices, and expert knowledge. Every project reflects our commitment 
                  to helping farmers achieve maximum productivity and profitability.
                </p>
              </div>

              {/* Values Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div 
                    key={index}
                    className="space-y-3 p-4 rounded-md hover:bg-white/50 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      {value.icon}
                      <h3 className="text-xl font-semibold text-greenDeep">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-base text-mutedGray leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;