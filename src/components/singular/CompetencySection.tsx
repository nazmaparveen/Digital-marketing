import React, { useState } from "react";

const CompetencySection: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionData = [
    {
      title: "Competency Frameworks",
      content: [
        "Developing competency frameworks aligned with global standards and industry benchmarks, refining strategies to enhance skills and capabilities in line with recognised practices.",
        "Assess users through self-assessment tools to identify capabilities and design solutions tailored to individual needs."
      ]
    },
    {
      title: "Programmes and Experiences",
      content: [
        "Developing or enhancing online, offline, and blended programs and experiences, such as bootcamps, hackathons, immersions, certifications, apprenticeship, skilling (re/up) and Bachelor's degrees, in collaboration with network partners."
      ]
    },
    {
      title: "Enhancing Institutional Competence",
      content: [
        "Developing strategic insights to provide agility and adaptability for HEIs through collaborative efforts of content providers, industry partners and government entities."
      ]
    },
    {
      title: "Continuous Feedback Loop",
      content: [
        "Constantly engaging with stakeholders to understand to evaluate effectiveness of the Singularis framework, solutions and service offerings."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side - Image */}
          <div className="lg:pr-8">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Team collaboration around laptop"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-4 py-2 rounded-full">
                Competency
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Built on the Foundation of Heutagogy<br />
              and Learning for Life
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Developing competency and self-efficacy by providing contextual awareness 
              through career insights and recommendations on relevant programmes and 
              experiences to enhance individual progression.
            </p>

            {/* Accordion Section */}
            <div className="space-y-2">
              {accordionData.map((item, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center py-4 text-left group focus:outline-none"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200 pr-4">
                      {item.title}
                    </h3>
                    
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center transform transition-transform duration-200 ${
                        activeAccordion === index ? 'rotate-45' : ''
                      }`}>
                        <svg 
                          className="w-4 h-4 text-white" 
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
                    activeAccordion === index ? 'max-h-96 pb-4' : 'max-h-0'
                  }`}>
                    <div className="pr-12">
                      <ul className="space-y-2">
                        {item.content.map((point, pointIndex) => (
                          <li key={pointIndex} className="text-gray-700 leading-relaxed flex items-start text-sm">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span dangerouslySetInnerHTML={{
                              __html: point.replace(
                                /\*\*(.*?)\*\*/g, 
                                '<strong>$1</strong>'
                              )
                            }} />
                          </li>
                        ))}
                      </ul>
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

export default CompetencySection;