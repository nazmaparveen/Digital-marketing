import React from "react";

export default function BannerSection() {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-7xl w-full">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 lg:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left - Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Team collaboration and business meeting"
                  className="w-full h-auto rounded-2xl object-cover shadow-lg"
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className="w-full lg:w-1/2 text-white space-y-6">
              <p className="text-lg leading-relaxed">
                The changing scape of{" "}
                <strong className="font-bold">
                  cosmopolitics, economy, environment and technology
                </strong>{" "}
                are exponentially transforming job roles as well as required
                competencies and experience thus creating a complex{" "}
                <strong className="font-bold">World of Careers.</strong>
              </p>

              <p className="text-lg leading-relaxed">
                By{" "}
                <strong className="font-bold">
                  actively engaging with a vast network and conducting
                  environmental scanning, future trend analysis, and utilizing
                  advanced analytics
                </strong>
                , Singularis excels in interpreting the evolving dynamics and
                making sense of the everchanging World of Career.
              </p>

              <div className="pt-4">
                <button className="bg-white text-blue-600 font-medium px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Know More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}