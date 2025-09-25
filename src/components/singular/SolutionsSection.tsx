// components/SolutionsSection.tsx
import React from "react";
import TogetherSection from "./TogetherSection";

const solutions = [
  {
    title: "Networks",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon1.png",
  },
  {
    title: "Employability",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon2.png",
  },
  {
    title: "Career Readiness",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon3.png",
  },
  {
    title: "Competency",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon4.png",
  },
  {
    title: "Mobility",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon5.png",
  },
  {
    title: "Technology Services",
    icon: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/homepage-solutiobns-icon6.png",
  },
];

const SolutionsSection = () => {
  return (
    <>
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
        Solutions and Initiatives
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
        We empower learning and unlearning to enhance human relevance in the <br />
        complex World of Careers.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {solutions.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition"
          >
            <img src={item.icon} alt={item.title} className="h-14 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
          </div>
        ))}
      </div>

    <div className="mt-12">
  <a
    href="/what-we-do/#solutionSection"
    className="border border-blue-600 text-blue-600 py-3 px-6 rounded-lg font-medium transition hover:bg-blue-600 hover:text-black"
  >
    Know more
  </a>
</div>

    </div>

    <TogetherSection />
    </>
  );
};

export default SolutionsSection;
