import React from 'react';
import VisionMissionSection from '../components/singular/VisionMissionSection';
import PrinciplesSection from '../components/singular/PrinciplesSection ';
import GovernanceStructureSection from '../components/singular/GovernanceStructureSection';
import WhySingularisSection from '../components/singular/WhySingularisSection ';
import BannerSection from '../components/singular/BannerSection';
import Emerging from '../components/singular/Emerging';
import OurStorySection from '../components/singular/OurStorySection ';
import OurTeam from '../components/singular/OurTeam ';
import Footer from '../components/singular/Footer';
import Navbar from '../components/singular/Navbar';

const SingularisGroup = () => {
  return (
    <div className="bg-[#f8f9fb] min-h-screen text-black font-sans">

<Navbar />
      {/* <header className="flex justify-between items-center px-6 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="text-xl font-bold flex items-center space-x-2">
          <img src="https://singularis.ventures/wp-content/uploads/cwv-webp-images/2024/09/singularisventures-logo.png.webp" alt="Logo" className="" />
        </div>
        <nav className="space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/singularis-group" className="font-semibold text-blue-600">Singularis Group</a>
          <a href="/what-we-do">What we do?</a>
          <a href="/how-we-do-it">How we do it?</a>
        </nav>
        <a href="/partner" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Partner with us
        </a>
      </header> */}

      <main className="px-6 md:px-20 py-12 flex flex-col md:flex-row gap-12">
        <section className="md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            Singularis Group is a dynamic{' '}
            <span className="text-blue-600 text-center">World of Career Network,</span> engaging with stakeholders
            to understand current realities and emerging trends.
          </h1>
        </section>
        <section className="md:w-1/2 text-gray-700 text-lg space-y-6">
          <p>
            We shape individual journeys by providing solutions and experiences that enhance human relevance
            in an ever-changing world. Our commitment to human-centric design creates a positive societal
            impact and fosters individual growth within the realm of careers.
          </p>
          <p>
            Singularis Group, with its continually growing networks, fosters bonds among Higher Education
            Institutions (HEIs), employers, content providers, recruitment agencies, governments, and
            supranational organisations. Through strategic engagement and innovative technology, we derive
            insights and offer recommendations by understanding opportunities to develop competencies suitable
            for stakeholder development.
          </p>
        </section>
      </main>

       <VisionMissionSection />
         <PrinciplesSection />
          <GovernanceStructureSection />
          <WhySingularisSection />
          <Emerging />
          <BannerSection />
          <OurStorySection />
          <OurTeam  />
          <Footer />
    </div>
  );
};

export default SingularisGroup;
