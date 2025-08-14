import React from 'react';
import { ArrowRight, TrendingUp, Users, Award, Target } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Your Growth,
                <span className="bg-gradient-to-r from-blue-800 to-cyan-500 bg-clip-text text-transparent block">
                  Our Strategy
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Transform your digital presence with data-driven marketing strategies that deliver measurable results and sustainable growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-blue-800 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                Get a Free Consultation
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-gray-300 text-gray-800 px-8 py-4 rounded-full font-semibold hover:border-blue-800 hover:text-blue-800 transition-all duration-200"
              >
                View Our Work
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-800">150+</div>
                <div className="text-gray-600 text-sm">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500">300%</div>
                <div className="text-gray-600 text-sm">Avg Growth</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-800">5+</div>
                <div className="text-gray-600 text-sm">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/7413915/pexels-photo-7413915.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Digital Marketing Strategy"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gradient-to-r from-cyan-500 to-blue-800 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </div>

        {/* Core Services Preview */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <TrendingUp className="text-white" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">SEO Services</h3>
            <p className="text-gray-600 text-sm">Boost your search rankings and organic traffic</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <Users className="text-white" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Social Media</h3>
            <p className="text-gray-600 text-sm">Engage your audience across all platforms</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <Target className="text-white" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Google Ads</h3>
            <p className="text-gray-600 text-sm">Drive targeted traffic with PPC campaigns</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
              <Award className="text-white" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Content Marketing</h3>
            <p className="text-gray-600 text-sm">Create compelling content that converts</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;