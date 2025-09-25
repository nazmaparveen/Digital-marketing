import React, { useState } from "react";
// import ContactFormModal from "./ContactFormModal";

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false); // ✅ Added state

  return (
    <>
      <div className="px-4 sm:px-8 md:px-12 lg:px-20 xl:px-32">
        <nav className="flex justify-between items-center py-4 bg-[#F9FAFB]">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <img
              src="https://www.shutterstock.com/image-vector/vector-logo-technology-concept-illustration-260nw-1381929314.jpg

"
              alt="Technology"
              className="h-20 sm:h-25"
            />
          </div>

          {/* Center Navigation */}
          <div className="bg-white px-6 py-2 rounded-lg shadow-md flex gap-6 items-center text-sm font-medium">
            <a href="/" className="text-blue-600 font-bold">
              Home
            </a>
            <a href="/singularis-group" className="text-black hover:text-blue-500">
              Singularis Group
            </a>
            <a href="/what-we-do" className="text-black hover:text-blue-500">
              What we do?
            </a>
            <a href="/how-we-do-it" className="text-black hover:text-blue-500">
              How we do it?
            </a>

              <a href="/our-blog" className="text-black hover:text-blue-500">
              Our Blogs
            </a>
          </div>

          {/* Partner Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="rounded bg-[#2d7eff] hover:bg-blue-600 text-white font-semibold py-3 px-6 transition duration-300"
          >
            Partner with us
          </button>
        </nav>
      </div>

      {/* Contact Modal */}
      {/* <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      /> */}
      
    </>
  );
};

export default Navbar;
