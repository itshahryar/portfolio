import React from "react";
import { Navbar, Footer } from "../components";

const MainLayout = ({ children, headerExtra = null }) => {
  return (
    <div className="relative z-0 bg-primary min-h-screen flex flex-col">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        {headerExtra}
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
