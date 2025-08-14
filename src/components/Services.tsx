import React from 'react';
import { Search, Users, Target, PenTool, Mail, BarChart3, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Search size={32} />,
      title: "SEO Services",
      description: "Comprehensive search engine optimization to boost your rankings and organic traffic",
      features: ["On-page SEO", "Off-page SEO", "Technical SEO", "Local SEO"],
      color: "from-blue-800 to-blue-600"
    },
    {
      icon: <Users size={32} />,
      title: "Social Media Marketing",
      description: "Strategic social media campaigns that engage your audience and build brand loyalty",
      features: ["Content Creation", "Community Management", "Paid Social Ads", "Influencer Marketing"],
      color: "from-cyan-500 to-cyan-400"
    },
    {
      icon: <Target size={32} />,
      title: "Pay-Per-Click Advertising",
      description: "Data-driven PPC campaigns that maximize your ROI and drive qualified traffic",
      features: ["Google Ads", "Bing Ads", "Shopping Campaigns", "Display Advertising"],
      color: "from-blue-800 to-cyan-500"
    },
    {
      icon: <PenTool size={32} />,
      title: "Content Marketing",
      description: "Compelling content strategies that educate, engage, and convert your audience",
      features: ["Blog Writing", "Video Marketing", "Infographics", "Content Strategy"],
      color: "from-cyan-500 to-blue-800"
    },
    {
      icon: <Mail size={32} />,
      title: "Email Marketing",
      description: "Automated email campaigns that nurture leads and drive customer retention",
      features: ["Campaign Design", "Automation Setup", "List Segmentation", "A/B Testing"],
      color: "from-blue-600 to-cyan-600"
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Analytics & Reporting",
      description: "Comprehensive tracking and reporting to measure success and optimize performance",
      features: ["Google Analytics", "Conversion Tracking", "Custom Reports", "ROI Analysis"],
      color: "from-cyan-600 to-blue-600"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Comprehensive Digital Marketing Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From SEO to social media, we offer a full suite of digital marketing services 
            designed to grow your business and maximize your online presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="flex items-center text-blue-800 font-semibold hover:text-cyan-500 transition-colors duration-200">
                  Learn More
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-800 to-cyan-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Digital Presence?</h3>
            <p className="text-lg mb-6 opacity-90">
              Let's discuss your goals and create a custom strategy that drives real results for your business.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-800 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              Schedule Your Free Strategy Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;