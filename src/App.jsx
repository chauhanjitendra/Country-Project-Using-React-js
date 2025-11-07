// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import RegionPage from "./pages/RegionPage";
import BorderCountries from "./pages/BorderCountries";

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/country/:name" element={<CountryDetails />} />
        <Route path="/region/:regionName" element={<RegionPage />} />
        <Route path="/borders/:borderCode" element={<BorderCountries />} />
      </Routes>
    </Router>
  );
};

export default App;
