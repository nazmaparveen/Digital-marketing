import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0C143D] text-white px-4 sm:px-8 lg:px-20 py-10">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-600 pb-6 gap-8">
        {/* Logo */}
        <div>
          <img
            src="https://www.shutterstock.com/image-vector/vector-logo-technology-concept-illustration-260nw-1381929314.jpg"
            alt="Technology"
            className="h-12"
          />
        </div>

        {/* Menu Links */}
        <div className="flex flex-col sm:flex-row sm:space-x-12 text-sm">
          <div className="space-y-2">
            <a
              href="https://singularis.ventures/singularis-group/"
              className="hover:underline"
            >
              Singularis Group
            </a>
            <a
              href="https://singularis.ventures/what-we-do/"
              className="hover:underline"
            >
              What We Do
            </a>
          </div>
          <div className="space-y-2 mt-4 sm:mt-0">
            <a
              href="https://singularis.ventures/how-we-do-it/"
              className="hover:underline"
            >
              How we do it?
            </a>

             <a
              href="https://singularis.ventures/how-we-do-it/"
              className="hover:underline"
            >
              Our Blogs
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-xs pt-6 gap-4">
        {/* LinkedIn Icon */}
        <a
          href="https://www.linkedin.com/company/singularis-ventures"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="text-white hover:text-blue-400 text-lg"
        >
          <i className="fa-brands fa-linkedin"></i>
        </a>

        {/* Copyright */}
        <p className="text-center">
          Copyright © 2025 Singularis Ventures All Rights Reserved.
        </p>

        {/* Version */}
        <p className="text-right text-gray-400">version 1.0.0</p>
      </div>
    </footer>
  );
};

export default Footer;
