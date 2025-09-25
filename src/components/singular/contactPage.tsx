import React, { useState } from "react";
import PartnerWithUs from "./PartnerWithUs ";
// import PartnerWithUs from "./PartnerWithUs";

const ContactPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Contact Us Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="rounded bg-[#2d7eff] hover:bg-blue-600 text-white font-semibold py-3 px-6 transition duration-300"
      >
        Contact Us
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full p-6 relative overflow-y-auto max-h-[90vh]">
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
            >
              ✕
            </button>

            {/* Your PartnerWithUs form */}
            <PartnerWithUs />
          </div>
        </div>
      )}
    </>
  );
};

export default ContactPage;
