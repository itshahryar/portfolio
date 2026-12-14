import { BrowserRouter, Route, Routes } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Works,
  Certifications,
  Education,
  Footer,
  Exp,
  Wrk,
  ProjectDetails,
  Skills,
  QuickLinks,
} from "./components";
import ScrollToTop from './components/ScrollToTop';
import RouteLoader from './components/RouteLoader';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteLoader />
      <Routes>
        {/* Main page routes */}
        <Route
          path="/"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
                <Hero />
              </div>
              <About />
              <Exp />
              <Wrk />
              <Education />
              <QuickLinks />
              <Contact />
              <Footer />
            </div>
          }
        />

        {/* Experience Page */}
        <Route
          path="/experience"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
              </div>
              <Experience />
              <Footer />
            </div>
          }
        />

        {/* Works Page */}
        <Route
          path="/projects"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
              </div>
              <Works />
              <Footer />
            </div>
          }
        />

        {/* Skills Page */}
        <Route
          path="/skills"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
              </div>
              <Skills />
              <Footer />
            </div>
          }
        />

        <Route
          path="/project/:id"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
              </div>
              <ProjectDetails />
              <Footer />
            </div>
          }
        />

        {/* Certifications Page */}
        <Route
          path="/certifications"
          element={
            <div className="relative z-0 bg-primary">
              <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                <Navbar />
              </div>
              <Certifications />
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;