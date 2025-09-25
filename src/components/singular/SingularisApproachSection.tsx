import React from "react";

const SingularisApproachSection: React.FC = () => {
  return (
    <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              How does Singularis Address the Widening 
              Competency Gap in a Disparate Career World?
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Singularis is deeply engaged in unravelling the complex and dynamic 
              World of Careers.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              By actively <strong>engaging with network partners and utilising data-driven 
              technological solutions,</strong> Singularis continuously maps and learns from 
              the evolving landscape, gaining critical insights into emerging needs and 
              identifying gaps and opportunities for stakeholders.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              <strong>Singularis sources services from its network via robust frameworks to 
              provide individualised solutions to its clientele.</strong>
            </p>
          </div>

          {/* Right Side - Pyramid Diagram */}
          <div className="flex justify-center lg:justify-end">
      <div className="relative w-full max-w-lg">
        <svg viewBox="0 0 400 400" className="w-full h-auto">
          {/* Main Triangle Background */}
          <polygon 
            points="200,20 100,360 300,360" 
            fill="#E8F4FD" 
            stroke="#60C4E6"
            strokeWidth="2"
            className="drop-shadow-lg"
          />
          
          {/* Customer Base - Top */}
          <g>
            <circle cx="200" cy="60" r="25" fill="#60C4E6" className="drop-shadow-sm"/>
            <text x="200" y="58" textAnchor="middle" className="fill-white text-xs font-semibold">
              CUSTOMER
            </text>
            <text x="200" y="70" textAnchor="middle" className="fill-white text-xs font-semibold">
              BASE
            </text>
          </g>

          {/* Government Entities */}
          <g>
            <rect x="175" y="100" width="50" height="30" rx="5" fill="#B494D1" className="drop-shadow-sm"/>
            <text x="200" y="115" textAnchor="middle" className="fill-white text-xs font-medium">
              Government
            </text>
            <text x="200" y="126" textAnchor="middle" className="fill-white text-xs font-medium">
              Entities
            </text>
          </g>

          {/* Higher Education Institutions - Left */}
          <g>
            <rect x="130" y="160" width="60" height="40" rx="5" fill="#E08A5B" className="drop-shadow-sm"/>
            <text x="160" y="175" textAnchor="middle" className="fill-white text-xs font-medium">
              Higher
            </text>
            <text x="160" y="186" textAnchor="middle" className="fill-white text-xs font-medium">
              Education
            </text>
            <text x="160" y="197" textAnchor="middle" className="fill-white text-xs font-medium">
              Institutions
            </text>
          </g>

          {/* Supranational Organizations - Right */}
          <g>
            <rect x="210" y="160" width="60" height="40" rx="5" fill="#F4A88A" className="drop-shadow-sm"/>
            <text x="240" y="175" textAnchor="middle" className="fill-white text-xs font-medium">
              Supranational
            </text>
            <text x="240" y="186" textAnchor="middle" className="fill-white text-xs font-medium">
              Organizations
            </text>
          </g>

          {/* Content Providers - Center Left */}
          <g>
            <rect x="145" y="220" width="50" height="30" rx="5" fill="#8FA8E8" className="drop-shadow-sm"/>
            <text x="170" y="235" textAnchor="middle" className="fill-white text-xs font-medium">
              Content
            </text>
            <text x="170" y="246" textAnchor="middle" className="fill-white text-xs font-medium">
              Providers
            </text>
          </g>

          {/* Employers - Center Right */}
          <g>
            <rect x="205" y="220" width="50" height="30" rx="5" fill="#E6C77A" className="drop-shadow-sm"/>
            <text x="230" y="240" textAnchor="middle" className="fill-white text-xs font-medium">
              Employers
            </text>
          </g>

          {/* Vocational Training - Left Bottom */}
          <g>
            <rect x="130" y="280" width="50" height="40" rx="5" fill="#6B93E8" className="drop-shadow-sm"/>
            <text x="155" y="295" textAnchor="middle" className="fill-white text-xs font-medium">
              Vocational
            </text>
            <text x="155" y="306" textAnchor="middle" className="fill-white text-xs font-medium">
              Training
            </text>
          </g>

          {/* Recruitment Agencies - Right Bottom */}
          <g>
            <rect x="220" y="280" width="50" height="40" rx="5" fill="#D4A373" className="drop-shadow-sm"/>
            <text x="245" y="295" textAnchor="middle" className="fill-white text-xs font-medium">
              Recruitment
            </text>
            <text x="245" y="306" textAnchor="middle" className="fill-white text-xs font-medium">
              Agencies
            </text>
          </g>
        </svg>
      </div>
    </div>
          
        </div>
      </div>
    </div>
  );
};

export default SingularisApproachSection;