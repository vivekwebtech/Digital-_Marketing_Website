import React from 'react';
import { CheckCircle, Users, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/7413992/pexels-photo-7413992.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Raghu - Digital Marketing Expert"
              className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-800 to-cyan-500 text-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">5+ Years</div>
              <div className="text-sm opacity-90">Experience</div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Meet Raghu: Your Digital Marketing Partner
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over 5 years of experience in digital marketing, I've helped businesses of all sizes achieve remarkable growth through data-driven strategies and innovative campaigns.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-500 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-gray-800">Proven Track Record</h4>
                  <p className="text-gray-600">Successfully managed 150+ campaigns with an average ROI of 300%</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-500 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-gray-800">Data-Driven Approach</h4>
                  <p className="text-gray-600">Every strategy is backed by thorough market research and analytics</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-500 mt-1" size={20} />
                <div>
                  <h4 className="font-semibold text-gray-800">Client-Centric Focus</h4>
                  <p className="text-gray-600">Personalized solutions tailored to your specific business goals</p>
                </div>
              </div>
            </div>

            {/* Mission & Values */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To empower businesses with cutting-edge digital marketing strategies that drive sustainable growth, 
                build brand authority, and create lasting customer relationships in the digital age.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <Target className="text-blue-800 mx-auto mb-2" size={24} />
                <h4 className="font-semibold text-gray-800 text-sm">Results-Focused</h4>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <Users className="text-cyan-500 mx-auto mb-2" size={24} />
                <h4 className="font-semibold text-gray-800 text-sm">Collaborative</h4>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <Award className="text-blue-800 mx-auto mb-2" size={24} />
                <h4 className="font-semibold text-gray-800 text-sm">Excellence</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;