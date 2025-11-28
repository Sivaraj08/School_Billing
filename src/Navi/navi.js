import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App"; // Student Master component
import Home from "./home"; // Home page
import StudentReport from "./StudentReport";
import StoreMasterReport from './StoreMasterReport'; // Student Report component (new)

const NavigateComponent = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Existing Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<App />} />

        {/* New Routes for Student Report */}
        <Route path="/store-report/:storeName" element={<StoreMasterReport />} /> {/* Student Master */}
        <Route path="/student-report/:id" element={<StudentReport />} /> {/* Student Report route */}
        
        {/* Optional: Redirect to Home by default */}
        <Route path="/store-report/:storeName" element={<Navigate to="/StoreMasterReport" />} />    
      </Routes>
    </BrowserRouter>
  );
};

export default NavigateComponent;
