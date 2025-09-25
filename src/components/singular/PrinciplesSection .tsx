import React from 'react';
import { Lightbulb, HandHeart, Search, Users } from 'lucide-react';

const PrinciplesSection = () => {
  const principles = [
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Creativity"
    },
    {
      icon: <HandHeart className="w-6 h-6" />,
      title: "Respect"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Transparency"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Accountability"
    }
  ];

  const guidingPrinciples = [
    "We design human centric solution that promote individual growth and contribute to positive social impact.",
    "We integrate diverse perspectives to develop creative and innovative solutions.",
    "We are committed to continuous learning and strive for ongoing improvement.",
    "We promote continuous and proactive collaboration and build strong relationships with stakeholders.",
    "We uphold ethical standards and practice integrity in all we do."
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-7xl w-full">
        <div className="bg-black rounded-3xl p-8 lg:p-12 text-white shadow-2xl">
          
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row items-start gap-8 mb-8">
            {/* Left - Title */}
            <div className="lg:w-1/3">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Principles <br />
                <span className="text-gray-300">and Values</span>
              </h2>
            </div>

            {/* Right - Content */}
            <div className="lg:w-2/3 space-y-4">
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-100">
                Principles that guide our actions and decisions
              </h3>
              <div className="space-y-4">
                {guidingPrinciples.map((principle, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-white mt-2 flex-shrink-0"></div>
                    <p className="text-gray-200 leading-relaxed">{principle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Icons Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => (
              <div key={index} className="bg-gray-800 rounded-2xl p-6 flex items-center gap-4 hover:bg-gray-700 transition-colors duration-200">
                <div className="bg-gray-600 rounded-full p-3 flex-shrink-0">
                  {principle.icon}
                </div>
                <span className="font-medium text-lg">{principle.title}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrinciplesSection;