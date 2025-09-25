import React, { useState } from "react";

const OpportunitiesSection: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionData = [
    {
      title: "Generating Actionable World of Work Insights",
      content: [
        "Leverage extensive networks and authoritative reports for World of Career environment scanning.",
        "Identify emerging industry trends, evolving job roles, and shifting skill demands.",
        "Recognise changes in the world of careers to strategically map growth opportunities."
      ]
    },
    {
      title: "Mapping Individual Aspirations and Designing Opportunity Pathways",
      content: [
        "Utilise advanced data-driven solutions to align individual aspirations and needs with existing and emerging opportunities.",
        "Provide individualised recommendations for learning and career progression.",
        "Design pathways that meet the evolving demands of the World of Career."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-4 py-2 rounded-full">
                Opportunities
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Unlocking Opportunities,<br />
              Empowering Futures
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Discovering opportunities by interpreting the career landscape to enhance skills and support career advancement.
            </p>

            {/* Accordion Section */}
            <div className="space-y-4">
              {accordionData.map((item, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center py-6 text-left group focus:outline-none"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 pr-4">
                      {item.title}
                    </h3>
                    
                    <div className="flex-shrink-0">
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
                      <ul className="space-y-3">
                        {item.content.map((point, pointIndex) => (
                          <li key={pointIndex} className="text-gray-700 leading-relaxed flex items-start">
                            <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image */}
<div className="flex justify-center lg:justify-end">
  <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-md">
    <img
      src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/what-we-do-banner2.jpg"
      alt="Banner"
      className="w-full h-[500px] object-cover"
    />
  </div>
</div>





          </div>
          
        </div>
      </div>
   
  );
};

export default OpportunitiesSection;