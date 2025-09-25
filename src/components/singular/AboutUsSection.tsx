// components/AboutUsSection.tsx

import React from "react";
import SolutionsSection from "./SolutionsSection";

const AboutUsSection = () => {
  return (
    <>
    <div className="bg-black text-white py-16 px-4 sm:px-8 mx-4 sm:mx-8 rounded-xl">
      <div className="max-w-6xl mx-auto text-left">
        <h2 className="text-white sm:text-4xl font-bold mb-4">
          <span className="text-[#e4e6e9]">About Us</span>
        </h2>
        <h3 className="text-xl sm:text-2xl font-semibold mb-8 text-white-800">
          Redefining Human Relevance in <br className="hidden sm:block" />
          the Emerging World of Careers.
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto text-white text-base mb-12">
          <div>
            <p>
              Singularis Group is a dynamic World of Career network, engaging with
              stakeholders to understand current realities and emerging trends. We
              shape individual journeys by providing solutions and experiences that
              enhance human relevance in an ever-changing world. Our commitment to
              human-centric design creates a positive societal impact and fosters
              individual growth within the realm of careers.
            </p>
          </div>
          <div>
            <p>
              Singularis Group, with its continually growing networks, fosters bonds
              among Higher Education Institutions (HEIs), employers, content
              providers, recruitment agencies, governments, and supranational
              organisations. Through strategic engagement and innovative technology,
              we derive insights and offer recommendations by understanding
              opportunities to develop competencies suitable for stakeholder
              development.
            </p>
          </div>
        </div>


        {/* Banner Images */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <img
            src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-about-banner1.png"
            alt="About 1"
            className="w-full sm:w-1/3 object-cover rounded-xl"
          />
          <img
            src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-about-banner2.png"
            alt="About 2"
            className="w-full sm:w-1/3 object-cover rounded-xl"
          />
          <img
            src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-about-banner3.png"
            alt="About 3"
            className="w-full sm:w-1/3 object-cover rounded-xl"
          />
        </div>

       <div className="flex justify-center mt-6">
  <a
    href="/singularis-group/"
    className="border border-white text-white py-3 px-6 rounded-lg font-medium transition hover:bg-white hover:text-black"
  >
    Know more
  </a>
</div>


      </div>
    </div>
 <SolutionsSection />

    </>
  );
};

export default AboutUsSection;
