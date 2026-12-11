
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

import "./MainLayout.css";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="main-layout">

      {/* Navigation Bar */}
      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Page Content */}
      <main className="main-layout-content">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
