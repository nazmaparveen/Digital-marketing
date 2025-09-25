import React, { useState } from "react";
import WhatWeOffer from "./WhatWeOffer";
import PartnerWithUs from "./PartnerWithUs ";
import ContactPage from "./contactPage";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#f9fafc] py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Shaping the Future of <br /> Human Progress
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              We empower learning and unlearning to enhance <br className="hidden lg:block" />
              human relevance in the complex World of Careers.
            </p>

            {/* Contact Us Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded bg-[#2d7eff] hover:bg-blue-600 text-white font-semibold py-3 px-6 transition duration-300"
            >
              Contact Us
            </button>
          </div>

          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/hompage-hero.png"
              alt="hero"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="bg-[#2d7eff] text-white py-6 px-4 rounded-2xl mx-auto max-w-[1000px]">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-0">
            <div className="text-center lg:text-left">
              <h2 className="text-xl md:text-2xl font-bold">Our Impact</h2>
            </div>

            <div>
              <ol className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-center">
                <li className="bg-white text-[#2d7eff] rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center mx-auto shadow-md">
                  <h3 className="text-lg font-bold">150k+</h3>
                  <p className="text-xs">Students</p>
                </li>
                <li className="bg-white text-[#2d7eff] rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center mx-auto shadow-md">
                  <h3 className="text-lg font-bold">20+</h3>
                  <p className="text-xs">Countries</p>
                </li>
                <li className="bg-white text-[#2d7eff] rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center mx-auto shadow-md">
                  <h3 className="text-lg font-bold">65+</h3>
                  <p className="text-xs">Partners</p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>



      {/* What We Offer Section */}
      <WhatWeOffer />

    
    </>
  );
};

export default Hero;
