import React, { useState } from "react";

const HeroSection: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionData = [
    {
      title: "Proactive and Continuous Engagement",
      content: "Build and sustain strong working relationships with network partners and actively engage with them to map challenges, identify gaps, and deliver targeted enhancements that address evolving needs."
    },
    {
      title: "Leveraging Network Expertise", 
      content: "Develop/design/source into solutions and expertise within our network to deliver unparalleled value to our clients, ensuring they benefit from collective intelligence of our partners."
    },
    {
      title: "Influencing Policy through Strategic Alliances",
      content: "Engage with strategic partners and authorities to influence policies, shaping the future of careers and education through informed and impactful advocacy."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-blue-100 text-black-800 text-sm font-medium px-4 py-2 rounded-full">
                Netork
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Building Network, Providing Insights and Deriving Value
            </h1>
            
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Team collaboration meeting"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Using network partners and technology-enabled solutions to understand 
                competency requirements and opportunity needs, as well as develop partnerships to 
                design effective solutions.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Our network spans higher education institutions, content providers, employers, 
                industry partners, and government entities, forming a solid ecosystem dedicated to 
                the World of Careers.
              </p>
            </div>

            {/* Accordion Section */}
            <div className="space-y-4">
              {accordionData.map((item, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center py-6 text-left group focus:outline-none"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                      {item.title}
                    </h3>
                    
                    <div className="flex-shrink-0 ml-4">
                      <div className={`w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center transform transition-transform duration-200 ${
                        activeAccordion === index ? 'rotate-45' : ''
                      }`}>
                        <svg 
                          className="w-5 h-5 text-white" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M12 4v16m8-8H4" 
                          />
                        </svg>
                      </div>
                    </div>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    activeAccordion === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}>
                    <div className="pr-14">
                      <p className="text-gray-700 leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default HeroSection;