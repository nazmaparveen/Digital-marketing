import React, { useState } from "react";
import Footer from "./Footer";
import { toast } from "react-toastify";

const PartnerWithUs = () => {
  const [ showMessage, setShowMessage ] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organizationType: "",
    companyName: "",
    partnershipType: "",
    message: "",
    termsAccepted: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    

    // Only access `checked` if it's a checkbox
    const checked = type === "checkbox" && "checked" in e.target ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.termsAccepted) {
      alert("Please accept the terms and conditions.");
      return;
    }
    setShowMessage(true);
    toast.success("From Submit");
    console.log("Form submitted:", formData);
    // Add form submission logic here (e.g. API call)
  };

  return (
    <>
      <div className="partnerWithUsWrapper bg-white py-16 px-4 sm:px-6 lg:px-16">
        <div className="partnerWithUsContainer max-w-7xl mx-auto">
          <div className="main flex flex-col lg:flex-row gap-10">
            <div className="left flex-shrink-0">
              <img
                src="https://singularis.ventures/wp-content/themes/twentytwentyone-child/assets/images/partner-with-us-banner.jpg"
                alt="Partner with us"
                className="rounded-lg w-full max-w-md"
              />
            </div>
            <div className="right w-full">
              <h3 className="text-3xl font-bold mb-2">Partner with us</h3>
              <p className="mb-6 text-gray-600">Join us to create a greater impact together.</p>

              {!showMessage && (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  />

                  <select
                    name="organizationType"
                    aria-label="Organization Type"
                    value={formData.organizationType}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  >

                    <option value="">- Select Type of Organization -</option>
                    <option value="Universities and Colleges">Universities and Colleges</option>
                    <option value="Vocational Schools">Vocational Schools</option>
                    <option value="Online Learning Platforms">Online Learning Platforms</option>
                    <option value="K12 Schools">K12 Schools</option>
                    <option value="Corporations">Corporations (MNCs, SMEs, Startups)</option>
                    <option value="Others">Others</option>
                  </select>

                  <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  />

                  <select
                    name="partnershipType"
                    aria-label="Partnership Type"
                    value={formData.partnershipType}
                    onChange={handleChange}
                    className="border p-3 rounded"
                  >

                    <option value="">- Select Type of Partnership -</option>
                    <option value="Research">Research and Innovation Collaborations</option>
                    <option value="Internship">Internship and Recruitment Partnerships</option>
                    <option value="Marketing">Marketing Partnerships</option>
                    <option value="Others">Others</option>
                  </select>

                  <textarea
                    name="message"
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={handleChange}
                    className="border p-3 rounded md:col-span-2"
                    rows={4}
                  />

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="termsAccepted"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onChange={handleChange}
                      className="w-4 h-4"
                    />
                    <label htmlFor="termsAccepted" className="text-sm">
                      I agree to the terms and conditions
                    </label>
                  </div>


                  <button
                    type="submit"
                    className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition md:col-span-2"
                  >
                    Send
                  </button>

                </form>

              )}

              {showMessage &&
              (
                <h1>Thank for your masg</h1>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PartnerWithUs;
