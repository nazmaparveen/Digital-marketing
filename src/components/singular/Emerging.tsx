import React, { useState } from "react";

export default function EmergingCareersSection() {
  const [activeTab, setActiveTab] = useState("EvolvingTabs");

  const tabs = [
    {
      id: "EvolvingTabs",
      title: "Evolving Work Concepts",
      content: (
        <>
          <p>
            The concept of work is rapidly changing. The average job lifespan
            and the half-life of skills are shrinking, driven by technological
            advancements and shifting societal values. Demographic shifts are
            also reshaping career choices and influencing work-life balance.
          </p>
          <ol>
            <li>
              <h5>100-Year Life:</h5>
              <p>
                The traditional 3-stage life model (education, work, retirement)
                is evolving into a more fluid and unpredictable career path.
                Individuals are now expected to adapt continuously throughout
                their careers (PwC).
              </p>
            </li>
            <li>
              <h5>Skill Relevance:</h5>
              <p>
                The number of skills required for a job is increasing by 10%
                annually, with 30% of skills from three years ago now obsolete.
                This trend highlights the growing importance of continual skill
                enhancement{" "}
                <a
                  href="https://www.weforum.org/agenda/2017/07/skill-reskill-prepare-for-future-of-work/"
                  target="_blank"
                  rel="noreferrer"
                >


                  (Gartner)
                </a>
                .
              </p>
            </li>
            <li>
              <h5>Shortened Skill Lifespan:</h5>
              <p>
                The average half-life of skills has dramatically decreased from
                30 years to just 6 years, making constant reskilling a necessity{" "}
                <a
                  href="https://www.weforum.org/agenda/2017/07/skill-reskill-prepare-for-future-of-work/"
                  target="_blank"
                  rel="noreferrer"
                >

                  (World Economic Forum)
                </a>
                .
              </p>
            </li>
          </ol>
        </>
      ),
    },
    {
      id: "EmergingTabs",
      title: "Emerging Employment Trends",
      content: (
        <>
          <p>
            New work models like freelancing, remote work, and hybrid
            arrangements are becoming standard. Companies are learning to be
            more agile, working with distributed teams, and scaling operations
            to meet changing demands. This is the future of work.
          </p>
          <ol>
            <li>
              <h5>Gig Economy:</h5>
              <p>
                The rise of freelance work is driving demand for new skills and
                greater adaptability in the workforce.
              </p>
            </li>
            <li>
              <h5>Remote Work:</h5>
              <p>
                The shift towards remote work is placing increased importance on
                digital communication and collaboration tools.
              </p>
            </li>
            <li>
              <h5>Hybrid Work:</h5>
              <p>
                A blend of in-office and remote work is becoming the standard
                working model.
              </p>
            </li>
            <li>
              <h5>Skills-Based Hiring:</h5>
              <p>
                Employers are increasingly valuing skills over formal education,
                leading to more inclusive and diverse workforces.
              </p>
            </li>
            <li>
              <h5>Lifelong Learning:</h5>
              <p>
                Continuous skill development is crucial to maintaining relevance
                in a competitive job market.
              </p>
            </li>
          </ol>
        </>
      ),
    },
    {
      id: "InsightsTabs",
      title: "Insights on the Changing Employment Landscape",
      content: (
        <>
          <p>
            The global employment landscape is undergoing significant
            transformation, driven by policy changes, technological
            advancements, and demographic shifts.
          </p>
          <ol>
            <li>
              <h5>Global Job Creation:</h5>
              <p>
                With supportive green economy policies, global job creation
                could reach 24 million by 2030 (ILO).
              </p>
            </li>
            <li>
              <h5>AI's Economic Impact:</h5>
              <p>
                AI is projected to contribute $15.7 trillion to the global
                economy by 2030, with major benefits expected in China and North
                America (PwC).
              </p>
            </li>
            <li>
              <h5>Reskilling Necessity:</h5>
              <p>
                By 2030, 375 million workers worldwide may need to reskill or
                upskill to stay competitive (McKinsey &amp; Company).
              </p>
            </li>
            <li>
              <h5>Africa's Workforce Growth:</h5>
              <p>
                Africa's workforce is projected to grow by 800 million by 2050,
                becoming the largest globally{" "}
                <a
                  href="https://www.linkedin.com/in/example"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title="LinkedIn"
                >
                  <img src="/linkedin-icon.svg" alt="LinkedIn" />
                </a>

                .
              </p>
            </li>
            <li>
              <h5>Demographic Shifts:</h5>
              <p>
                Changing demographics are significantly impacting career choices
                and approaches to work-life balance.
              </p>
            </li>
          </ol>
        </>
      ),
    },
    {
      id: "TrendsTabs",
      title: "Trends in Education and Skill Development",
      content: (
        <>
          <p>
            The rise of online platforms is revolutionising education and skill
            development, breaking down traditional barriers to knowledge and
            access.
          </p>
          <ol>
            <li>
              <h5>Online Education:</h5>
              <p>
                The expansion of online learning platforms is making education
                more accessible and flexible.
              </p>
            </li>
            <li>
              <h5>Personalised and Adaptive Learning:</h5>
              <p>
                Customised learning experiences are becoming more common,
                allowing individuals to learn at their own pace and style.
              </p>
            </li>
            <li>
              <h5>Skill-Based and Competency-Based Education:</h5>
              <p>
                There is a growing focus on education models that prioritise
                practical skills and competencies over traditional academic
                credentials.
              </p>
            </li>
            <li>
              <h5>Micro-Learning and Credentialing:</h5>
              <p>
                Bite-sized learning and micro-credentials are gaining
                popularity, allowing individuals to continuously update their
                skills.
              </p>
            </li>
            <li>
              <h5>Immersive Learning:</h5>
              <p>
                Emerging technologies like AR/VR are enhancing the learning
                experience, providing immersive and interactive educational
                opportunities.
              </p>
            </li>
          </ol>
        </>
      ),
    },
  ];

  return (
    <section className="emergingWrapper py-8">
      <div className="emergingContainer max-w-screen-xl mx-auto px-6">
        <h3 className="text-2xl font-bold mb-6">Emerging World of Careers</h3>

        <div className="mainWrapper flex flex-col md:flex-row gap-6">
          {/* Tabs List */}
          <div className="mainLeft flex flex-col gap-2 w-full md:w-1/3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left p-2 rounded ${activeTab === tab.id
                  ? "bg-black text-white font-semibold"
                  : "bg-gray-100 hover:bg-gray-200"
                  }`}
              >
                {tab.title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mainRight w-full md:w-2/3">
            {tabs.map(
              (tab) =>
                activeTab === tab.id && (
                  <div
                    key={tab.id}
                    className="tabcontents space-y-4"
                  >
                    {tab.content}
                  </div>
                )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
