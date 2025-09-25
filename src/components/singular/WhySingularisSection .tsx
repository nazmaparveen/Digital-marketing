import React from 'react';

const WhySingularisSection = () => {
  return (
    <div className="bg-gray-50 py-16 px-6 sm:px-12 lg:px-24">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
        Why Singularis
      </h1>

      {/* Understanding the Context Section */}
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Understanding the Context
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          Societal, climactic, and technological changes are rapidly altering the way we live, connect, and work. As these shifts continue to reshape our world, the traditional pathways to career success are being redefined, making it essential for individuals and organisations alike to adapt. In response, we identify and address two primary issues that need to be tackled to bring more flexibility, efficiency, and effectiveness to the World of Work. Firstly, there is a pressing need for continuous skill development and upskilling to keep pace with the rapidly evolving job market. Secondly, fostering stronger collaboration between educational institutions, employers, and policymakers is crucial to ensure that the workforce is equipped with the relevant competencies and experiences necessary for the future of work.
        </p>
      </div>

   
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        
        {/* Left Side - Diamond Stakeholder Diagram */}
        <div className="flex justify-center">
          <div className="relative w-80 h-80">
            {/* Center diamond - Content Providers */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-16 bg-blue-500 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Content Providers
            </div>
            
            {/* Top diamond - Higher education institutions */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-pink-400 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Higher education institutions
            </div>
            
            {/* Left diamond - Vocational Training */}
            <div className="absolute top-1/2 left-8 transform -translate-y-1/2 w-32 h-16 bg-orange-400 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Vocational Training
            </div>
            
            {/* Right diamond - Employers */}
            <div className="absolute top-1/2 right-8 transform -translate-y-1/2 w-32 h-16 bg-orange-500 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Employers
            </div>
            
            {/* Bottom left - Recruitment agencies */}
            <div className="absolute bottom-8 left-16 w-32 h-16 bg-pink-500 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Recruitment agencies
            </div>
            
            {/* Bottom right - Government entities */}
            <div className="absolute bottom-8 right-16 w-32 h-16 bg-orange-400 text-white rounded-lg flex items-center justify-center text-sm font-medium text-center shadow-lg">
              Government entities
            </div>
            
            {/* Caption */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-sm text-gray-600 font-medium">
              (Fragmented World of Careers)
            </div>
          </div>
        </div>

        {/* Right Side - Two Text Boxes */}
        <div className="lg:col-span-2 space-y-6">
          {/* Purple Box */}
          <div className="bg-purple-500 text-white p-8 rounded-3xl shadow-lg">
            <p className="text-lg leading-relaxed">
              We recognise the need for proactive and collaborative engagement among educational institutions, employers and policymakers in order to meet the advancing needs of the World of Careers hence widening competencies and experiences.
            </p>
          </div>

          {/* Blue Box */}
          <div className="bg-blue-400 text-white p-8 rounded-3xl shadow-lg">
            <p className="text-lg leading-relaxed">
              The changing scape of cosmopolitics, economy, environment and technology are exponentially transforming job roles as well as required competencies and experience thus creating a complex World of Careers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhySingularisSection;