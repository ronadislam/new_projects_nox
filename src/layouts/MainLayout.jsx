import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LiveChatWidget from "../components/LiveChatWidget";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar></Navbar>

      {/* Main content */}
      <main>
        <Outlet /> {/* এখানে রাউটের পেজ লোড হবে */}
       
      </main>

      {/* Footer */}
      <Footer />
       
    </div>
  );
}
