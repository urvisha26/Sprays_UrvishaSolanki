import React from 'react';
import { Routes, Route } from "react-router-dom";

import Navbar from './Components/navbar/Navbar'
import Hero from './Components/hero/Hero'
import Section1 from './Components/section1/Section1'
import Section3 from './Components/section3/Section3'
import Section4 from './Components/section4/Section4'
import Section5 from './Components/section5/Section5'
import Section6 from './Components/section6/Section6'
import Section7 from './Components/section7/Section7';
import Section8 from './Components/section8/Section8';
import Section9 from './Components/section9/Section9';
import Section10 from './Components/section10/Section10';
import Footer from './Components/footer/Footer';
import Cassili from './pages/Cassili';
import Contact from './pages/Contact';
import BlogPage from './pages/BlogPage';
import Section2 from './Components/section2/Section2';
import Collection from './pages/Collection';

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Section1 />
              <Section2/>
              <Section3 />
              <Section4 />
              <Section5 />
              <Section6 />
              <Section7 />
              <Section8 />
              <Section9 />
              <Section10 />
            </>
          }
        />

        <Route path="/cassili" element={<Cassili />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/BlogPage" element={<BlogPage />} />
        <Route path="/Collection" element={<Collection />} />
        
      </Routes>

      <Footer />
    </div>
  );
}

export default App;