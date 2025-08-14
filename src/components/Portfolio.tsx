import React from 'react';
import { ExternalLink, TrendingUp, Users, DollarSign } from 'lucide-react';

const Portfolio = () => {
  const caseStudies = [
    {
      title: "E-commerce Fashion Brand",
      category: "SEO & Content Marketing",
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
      results: {
        traffic: "+285%",
        conversions: "+156%",
        revenue: "+$2.1M"
      },
      description: "Transformed an emerging fashion brand's online presence through comprehensive SEO strategy and content marketing."
    },
    {
      title: "SaaS Technology Company",
      category: "PPC & Social Media",
      image: "https://images.pexels.com/photos/7413915/pexels-photo-7413915.jpeg?auto=compress&cs=tinysrgb&w=800",
      results: {
        leads: "+340%",
        cac: "-45%",
        roas: "420%"
      },
      description: "Drove qualified lead generation and reduced customer acquisition costs through targeted PPC campaigns."
    },
    {
      title: "Local Restaurant Chain",
      category: "Local SEO & Social",
      image: "https://images.pexels.com/photos/7688460/pexels-photo-7688460.jpeg?auto=compress&cs=tinysrgb&w=800",
      results: {
        footfall: "+180%",
        reviews: "+92%",
        bookings: "+225%"
      },
      description: "Increased local visibility and customer engagement for a growing restaurant chain across multiple locations."
    },
    {
      title: "B2B Consulting Firm",
      category: "LinkedIn & Email Marketing",
      image: "https://images.pexels.com/photos/7413992/pexels-photo-7413992.jpeg?auto=compress&cs=tinysrgb&w=800",
      results: {
        connections: "+450%",
        meetings: "+280%",
        clients: "+65%"
      },
      description: "Built thought leadership and generated high-value B2B leads through strategic LinkedIn and email campaigns."
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Success Stories & Case Studies
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how we've helped businesses across various industries achieve remarkable growth 
            through strategic digital marketing campaigns.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <div className="relative">
                <img 
                  src={study.image} 
                  alt={study.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-800 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {study.category}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{study.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{study.description}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(study.results).map(([key, value], idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-2xl font-bold text-blue-800 mb-1">{value}</div>
                      <div className="text-sm text-gray-500 capitalize">{key.replace('_', ' ')}</div>
                    </div>
                  ))}
                </div>
                
                <button className="flex items-center text-blue-800 font-semibold hover:text-cyan-500 transition-colors duration-200">
                  View Full Case Study
                  <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Success Metrics */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
              Our Track Record Speaks for Itself
            </h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="text-white" size={32} />
                </div>
                <div className="text-3xl font-bold text-blue-800">300%</div>
                <div className="text-gray-600">Average Growth</div>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto">
                  <Users className="text-white" size={32} />
                </div>
                <div className="text-3xl font-bold text-cyan-500">150+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto">
                  <DollarSign className="text-white" size={32} />
                </div>
                <div className="text-3xl font-bold text-blue-800">$50M+</div>
                <div className="text-gray-600">Revenue Generated</div>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="text-white" size={32} />
                </div>
                <div className="text-3xl font-bold text-cyan-500">98%</div>
                <div className="text-gray-600">Client Retention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;