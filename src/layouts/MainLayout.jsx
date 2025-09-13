import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar></Navbar>

      {/* Main content */}
      <main className="flex-1 container mx-auto">
        <Outlet /> {/* এখানে রাউটের পেজ লোড হবে */}
        
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
