import React, { useState } from "react";

interface AccordionItem {
  title: string;
  content: string[];
}

const SolutionSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const data: AccordionItem[] = [
    {
      title: "Network",
      content: [
        "Building partnerships and driving strategic engagement for mobility, employability, competency development, validation and other strategic initiatives.",
        "Discovering opportunities by interpreting the career landscape to enhance skills and support career advancement."
      ]
    },
    {
      title: "Employability",
      content: ["Recruitment and job placement services", "Hackathons"]
    },
    {
      title: "Career Readiness",
      content: ["Internship Services", "Career Prep solutions - coaching and mentoring"]
    },
    {
      title: "Competency",
      content: [
        "Developing competency frameworks aligned with global standards and industry benchmarks",
        "Providing programmes and experiences via online, offline, and blended ways",
        "Enhancing Institutional agility"
      ]
    },
    {
      title: "Mobility",
      content: [
        "Pathways Programs (Twinning)",
        "Student and Staff exchange programmes",
        "Immersion programmes",
        "International Student Admission",
        "Skill Mobility"
      ]
    },
    {
      title: "Technology Services",
      content: ["WoW Platforms customisation: LXP, SIS and Custom Solutions"]
    }
  ];

  return (
    <div className="bg-gray-50 py-16" id="solutionSection">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Solutions and Initiatives</h1>
            <p className="text-gray-600">
              We empower learning and unlearning to enhance human relevance in the complex World of Careers.
            </p>
            <img
              src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/what-we-do-solution.png"
              alt="Solutions"
              className="w-full max-w-sm"
            />
          </div>

          {/* Right side - Accordion */}
          <div className="space-y-4">
            {data.map((item, index) => (
              <div key={index}>
                <button
                  className={`w-full flex justify-between items-center px-6 py-4 text-left font-semibold rounded-xl shadow-sm ${
                    openIndex === index ? "bg-white-100 text-black" : "bg-white text-black"
                  }`}
                  onClick={() => toggleAccordion(index)}
                >
                  {item.title}
                  <span className="text-xl">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="bg-white-100 text-black px-6 py-4 rounded-b-xl">
                    <ul className="list-disc ml-5 space-y-2">
                      {item.content.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionSection;
