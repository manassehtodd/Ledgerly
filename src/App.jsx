import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { ArrowRightEndOnRectangleIcon } from "@heroicons/react/24/outline";
import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";
import { Analytics } from "@vercel/analytics/react";

import Dashboard from "./Pages/Dashboard";
import Transactions from "./Pages/transaction";
import NavBar from "./components/NavBar";
import Topbar from "./components/TopBar";

export default function App() {
  const [showNav, setShowNav] = useState(false);

  return (
    <div className="Container bg-gray-500 h-screen">
      <Topbar />
    <div className="flex h-[calc(100%-64px)]">  
      {/* Sidebar */}
      <div
        className={`transition-all duration-300  ${
          showNav ? "w-56" : "w-0 p-0 overflow-hidden"
        } h-auto`}
      >
        <NavBar />
      </div>

      {/* Main Content */}
      <div className="bg-white rounded h-auto w-full">
        
        {/* Toggle Button */}
        <button
          onClick={() => setShowNav(!showNav)}
          className="m-4 px-4 py-2 bg-zinc-900 text-white rounded"
        >
          {showNav ? <ArrowLeftStartOnRectangleIcon className="h-5 w-5" /> : <ArrowRightEndOnRectangleIcon className="h-5 w-5" />}
        </button>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
          </Routes>

      </div>
    </div>
      <Analytics />
    </div>
  );
}