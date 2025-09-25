import React from "react";
import PartnerWithUs from "./PartnerWithUs ";

const cardData = [
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner1.jpg",
    alt: "Learners and Practitioner",
    title: "Learners and Practitioners",
    desc:
      "Learners and practitioners can access insights into the world of work, individualised competency development programmes, tailored experiences, and career progression opportunities.",
  },
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner2.jpg",
    alt: "Education institutions",
    title: "Education institutions",
    desc:
      "HEIs can enhance institutional quality by aligning programmes with industry needs, developing new programmes and pathway initiatives, creating relevant experiences, and providing internships, competency development, and job placement opportunities.",
  },
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner3.jpg",
    alt: "Employers",
    title: "Employers",
    desc:
      "Employers can hire work-ready graduates and professionals, develop a graduate pipeline to the world of work through bespoke solutions, and access tailored skilling and upskilling programmes.",
  },
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner4.jpg",
    alt: "Content providers",
    title: "Content Providers",
    desc:
      "By constantly engaging with our HEIs and industry partners, content providers can develop industry-relevant programmes and experiences for our network.",
  },
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner5.jpg",
    alt: "Assessment and Validation providers",
    title: "Assessment and Validation Providers",
    desc:
      "Assessment and Validation Providers can gain deep insights into the evolving career landscape by offering precise evaluations and validations.",
  },
  {
    img: "https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/together-banner6.jpg",
    alt: "Policymakers",
    title: "Policymakers",
    desc:
      "Policymakers can gain strategic insights into the evolving career landscape and needs, and develop solutions through collaborative engagement.",
  },
];

const TogetherSection = () => {
  return (
    <>
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-12">
        Together, we create a future that enhances <br /> human relevance in the
        World of Careers.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-lg h-[340px]"
          >
            <img
              src={card.img}
              alt={card.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 flex flex-col justify-end">
              <h3 className="text-white text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-white text-sm leading-relaxed">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl sm:text-3xl font-semibold mt-16">
        Through proactive engagement with our network and continuous <br />
        development and evaluation of solutions, we can achieve this goal.
      </h2>
    </div>
 <PartnerWithUs />
</>
  );
};

export default TogetherSection;
