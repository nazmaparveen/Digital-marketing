// src/App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PortfolioPage from "./page/PortfolioPage";
import PatientPage from "./page/PatientPage";
import MedicationPage from "./page/MedicationPage";
import AssignmentPage from "./page/AssignmentPage"
import LoginForm from "./page/LoginForm";
import ProfilePage from "./page/ProfilePage";
import RegisterForm from "./page/RegisterForm";
import UserManagement from "./page/UserListPage";
import UserListPage from "./page/UserListPage";




const App = () => {
  return (
    <Router>  
      <Routes>
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/" element={<PortfolioPage />} />
           <Route path="/patients" element={<PatientPage />} />
            <Route path="/medications" element={<MedicationPage />} />
             <Route path="/assignments" element={<AssignmentPage />} />
              <Route path="/profile" element={<ProfilePage />} />
                <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              
 <Route path="/user" element={<UserListPage  />} />
              {/* <Route path="/login" element={<LoginForm />} /> */}
              {/* <Route path="/login" element={<LoginForm onClose={() => {}} />} /> */}

      </Routes>
    </Router>
  );
};

export default App;
