import React from "react";

const OurStorySection = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Side */}
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
            
            <div className="space-y-4">
              {/* Team Members Button */}
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-full px-8 py-4 text-white flex items-center justify-between min-w-80">
                <span className="text-xl font-medium">Team Members</span>
                <span className="bg-white bg-opacity-20 rounded-full px-4 py-2 text-lg font-bold">50+</span>
              </div>
              
              {/* Across Countries Button */}
              <div className="bg-gradient-to-r from-pink-400 to-pink-500 rounded-full px-8 py-4 text-white flex items-center justify-between min-w-80">
                <span className="text-xl font-medium">Across Countries</span>
                <span className="bg-white bg-opacity-20 rounded-full px-4 py-2 text-lg font-bold">10+</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="lg:w-2/3">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Team members with</h3>
            
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {/* Left Column */}
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">25+ year experience in <strong className="font-semibold text-gray-900">entrepreneurship</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">25+ years in <strong className="font-semibold text-gray-900">Higher Education Institutions</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">20+ years in <strong className="font-semibold text-gray-900">EdTech</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">25+ years in <strong className="font-semibold text-gray-900">transnational projects</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">20+ in <strong className="font-semibold text-gray-900">product development and technology solutions</strong></span>
                </li>
              </ul>
              
              {/* Right Column */}
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">20+ in <strong className="font-semibold text-gray-900">innovation in employability</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">10+ years in <strong className="font-semibold text-gray-900">data sciences</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">20+ <strong className="font-semibold text-gray-900">international finances</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">24+ years <strong className="font-semibold text-gray-900">building networks</strong></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStorySection;