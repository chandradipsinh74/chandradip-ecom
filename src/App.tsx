import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import ProductPage from "./components/ProductPage";
import TopSeller from "./components/TopSeller";
import { useState } from "react";
import { Menu } from "lucide-react";
import { FilterProvider } from "./components/FilterContext";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <FilterProvider>
      <Router>
        <div className="flex flex-col md:flex-row h-screen">
          {/* Mobile menu button */}
          <button
            className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-full shadow-lg"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          
          <div className="flex-1 overflow-y-auto md:ml-60">
            <div className="flex flex-col lg:flex-row">
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<MainContent />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                </Routes>
              </div>
              
              <div className="lg:w-80 xl:w-96 shrink-0 px-4">
                <TopSeller />
              </div>
            </div>
          </div>
        </div>
      </Router>
    </FilterProvider>
  );
}