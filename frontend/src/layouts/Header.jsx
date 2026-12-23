import { Search, Bell, Menu, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageNames = {
  "/": "Dashboard",
  "/ideas": "Ideas",
  "/meetings": "Meetings",
  "/projects": "Projects",
  "/discussions": "Discussions",
  "/team-management": "Team Management",
  "/team-directory": "Team Directory"
};

function Header({ setSidebarOpen }) {
  const location = useLocation();
  const activePage = pageNames[location.pathname] || "WorkSphere";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E3EDE6] bg-white/95 px-5 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 hover:bg-[#F0FAF3] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <p className="text-xs text-[#89938B]">Workspace / Overview</p>
          <h2 className="text-lg font-bold">{activePage}</h2>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden h-10 w-60 items-center gap-2 rounded-xl border border-[#E3EDE6] bg-[#FAFCFA] px-3 md:flex">
          <Search size={17} className="text-[#929B94]" />
          <input
            placeholder="Search workspace..."
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 text-[#59645C] hover:bg-[#F0FAF3]"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-[#08C96B]" />
        </button>

        <button className="flex items-center gap-2 border-l border-[#E3EDE6] pl-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDF5E6] text-sm font-bold text-[#009D4A]">
            MF
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold">Workspace Admin</p>
            <p className="text-[10px] text-[#929B94]">Administrator</p>
          </div>
          <ChevronDown size={14} className="hidden text-[#929B94] sm:block" />
        </button>
      </div>
    </header>
  );
}

export default Header;
