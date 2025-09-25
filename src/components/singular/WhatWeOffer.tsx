// src/components/WhatWeOffer.tsx
import React from "react";
import AboutUsSection from "./AboutUsSection";

const WhatWeOffer = () => {
  return (
     <>
    <section className="bg-white py-12 px-4 sm:px-8 md:px-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">What we offer</h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-left">
          <li className="bg-[#f9f9f9] p-6 rounded-xl shadow-md">
  <div className="flex items-center gap-4 mb-4">
    <img
      src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-whatweoffer-1.png"
      alt="Networks"
      className="w-16 h-16 rounded-full bg-red-500"
    />
    <h3 className="text-lg font-semibold">Networks</h3>
  </div>
  <p className="text-sm text-black-700">
    Using network partners and technology-enabled solutions to understand competency
    requirements and opportunity needs, as well as develop partnerships to design effective
    solutions.
  </p>
</li>


          <li className="bg-[#f9f9f9] p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-whatweoffer-2.png"
                alt="Opportunities"
                className="w-16 h-16 mb-2  bg-pink-500  rounded-full"
              />
              <h3 className="text-lg font-semibold">Opportunities</h3>
            </div>
            <p className="text-sm text-gray-700">
              Discovering opportunities by interpreting the career landscape to enhance skills and
              support career advancement.
            </p>
          </li>

          <li className="bg-[#f9f9f9] p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-whatweoffer-3.png"
                alt="Competencies"
                className="w-16 h-16 mb-2  bg-blue-500  rounded-full"
              />
              <h3 className="text-lg font-semibold">Competencies</h3>
            </div>
            <p className="text-sm text-gray-700">
              Developing competency and self-efficacy by providing contextual awareness through career
              insights and recommendations on relevant programmes and experiences to enhance individual
              progression.
            </p>
          </li>
        </ol>

        <div className="mt-10">
          <a
            href="/what-we-do/"
            className="inline-block px-6 py-2 border border-[#2d7eff] text-[#2d7eff] rounded-full hover:bg-[#2d7eff] hover:text-white transition"
          >
            Explore more
          </a>
        </div>
      </div>
    </section>

      <AboutUsSection />
     </>
  );
};

export default WhatWeOffer;
