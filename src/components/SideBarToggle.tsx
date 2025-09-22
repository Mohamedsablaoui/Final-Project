import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

export function SidebarToggle() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Sidebar for desktop or when open on mobile */}
      {(!isMobile || sidebarOpen) && (
        <div className={`${isMobile ? "fixed inset-0 z-40" : ""}`}>
          {/* Overlay for mobile */}
          {isMobile && (
            <div
              className="fixed inset-0 bg-gray-600 bg-opacity-75"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Sidebar component */}
          <div className={`relative ${isMobile ? "z-50" : ""}`}>
            <Sidebar isMobile={isMobile} />
          </div>
        </div>
      )}

      {/* Mobile menu button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}
    </>
  );
}
export default SidebarToggle;
