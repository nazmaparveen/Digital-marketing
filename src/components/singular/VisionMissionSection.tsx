import React from 'react';

const VisionMissionSection = () => {
  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left Section - Vision & Mission */}
          <div className="flex-1 bg-[#4285f4] text-white p-8 lg:p-12 rounded-2xl relative overflow-hidden">
            {/* Subtle decorative element */}
            <div className="absolute top-8 right-8 opacity-10">
              <div className="w-24 h-24 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-12 h-12 border border-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              {/* Vision Block */}
              <div className="relative z-10">
                <h3 className="text-lg font-medium text-white/90 mb-3">Vision</h3>
                <h2 className="text-2xl lg:text-3xl font-bold leading-tight">
                  Shaping the Future of Human Progress.
                </h2>
              </div>

              {/* Mission Block */}
              <div className="relative z-10">
                <h3 className="text-lg font-medium text-white/90 mb-3">Mission</h3>
                <h2 className="text-2xl lg:text-3xl font-bold leading-tight">
                  Redefining Human Relevance in the Emerging World of Careers.
                </h2>
              </div>
            </div>
          </div>

          {/* Right Section - Image */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration and discussion"
                className="w-full h-auto rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionMissionSection;