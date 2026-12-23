import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Lightbulb,
  CalendarDays,
  FolderKanban,
  MessageSquare,
  Users,
  ContactRound,
  Sparkles,
  ChevronRight
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Ideas", path: "/ideas", icon: Lightbulb },
  { label: "Meetings", path: "/meetings", icon: CalendarDays },
  { label: "Projects", path: "/projects", icon: FolderKanban },
  { label: "Discussions", path: "/discussions", icon: MessageSquare },
  { label: "Team Management", path: "/team-management", icon: Users },
  { label: "Team Directory", path: "/team-directory", icon: ContactRound }
];

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#E3EDE6] bg-white transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex h-[76px] items-center gap-3 border-b border-[#EAF0EB] px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#08C96B] text-white">
            <Sparkles size={23} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">WorkSphere</h1>
            <p className="text-[10px] font-semibold tracking-[2px] text-[#00A94F]">
              POWERED BY PARKNEX AI
            </p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-[#9AA49C]">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {navigation.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#EAF8F0] text-[#00A94F]"
                      : "text-[#68716B] hover:bg-[#F5F9F5] hover:text-[#171A18]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={19} />
                    {label}
                    {isActive && (
                      <ChevronRight size={16} className="ml-auto" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-[#D8EEDF] bg-[#F0FAF3] p-4">
            <div className="mb-2 flex items-center gap-2 text-[#00A94F]">
              <Sparkles size={17} />
              <span className="text-xs font-bold">WorkSphere AI</span>
            </div>
            <p className="text-xs leading-5 text-[#66736A]">
              Make your workspace smarter with AI-powered productivity.
            </p>
          </div>
          <p className="mt-5 text-center text-[10px] text-[#A0AAA2]">
            © 2026 Parknex AI
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
