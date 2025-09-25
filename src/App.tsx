// src/App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./page/HomePage";
import SingularisGroup from "./page/SingularisGroup ";
import WhatWeDo from "./page/WhatWeDo";
import HowWeDoIt from "./page/HowWeDoIt";
import OurBlogs from "./page/OurBlogs";
import BlogDetail from "./page/BlogDetail";





const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/singularis-group" element={<SingularisGroup />} />
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/how-we-do-it" element={<HowWeDoIt />} />
        <Route path="/our-blog" element={<OurBlogs />} />
           <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
