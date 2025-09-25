import React from "react";

const InterpretingDynamicsSection: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side - Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="rounded-2xl overflow-hidden shadow-lg max-w-md w-full">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
                alt="Professional woman working on laptop"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Interpreting the Dynamics of the Career Landscape
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Singularis leverages expertise from its active network partners to design 
              innovative solutions and offerings. These solutions are grounded in a 
              heutagogical framework, fostering competency development, self-efficacy, 
              and continuous learning.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              By engaging with stakeholders, Singularis bridges gaps and provides 
              enhancements, ultimately empowering stakeholders to thrive in the complex 
              World of Careers. With its ongoing engagement and innovative services, 
              Singularis aims to:
            </p>
            
            <ul className="space-y-4 mt-6">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></span>
                <span className="text-lg text-gray-700 leading-relaxed">
                  Enhance agility and adaptability between educational institutions, 
                  employers, content providers, and policymakers, enabling them to 
                  develop relevant and forward-thinking solutions and experiences.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></span>
                <span className="text-lg text-gray-700 leading-relaxed">
                  Strengthen individual competencies for career progression, personal 
                  growth and relevance for societal impact, improving access to 
                  opportunities and promoting self efficacy.
                </span>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default InterpretingDynamicsSection;