import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#171A18]">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="min-h-screen lg:ml-[260px]">
        <Header setSidebarOpen={setSidebarOpen} />

        <div className="mx-auto max-w-[1500px] p-5 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
