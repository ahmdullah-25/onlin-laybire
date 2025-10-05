 import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HeroSection from "./components/HeroSection";
import FeaturedBooks from "./components/FeaturedBooks";
import SearchFilter from "./components/SearchFilter";
import PDFVideoSection from "./components/PDFVideoSection";
import RecentUploads from "./components/RecentUploads";
import Statistics from "./components/Statistics";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import BookDetails from "./components/BookDetails";
import Navbar from "./components/Navbar";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
            <Navbar /> {/* এখানে Navbar যুক্ত করা হলো */}
              <HeroSection />
              <FeaturedBooks />
              <SearchFilter />
              <PDFVideoSection />
              <RecentUploads />
              <Statistics />
              <Testimonials />
              <CTASection />
              <Footer />
            </>
          }
        />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/signup" element={<div className="text-center text-2xl py-20">Signup Page Placeholder</div>} />
      </Routes>
    </Router>
  );
};

export default App;
