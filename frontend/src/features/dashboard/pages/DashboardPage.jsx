import {
  Lightbulb,
  FolderKanban,
  CheckCircle2,
  CalendarDays,
  ArrowUpRight,
  MoreHorizontal,
  Clock3,
  Sparkles,
  Plus
} from "lucide-react";

const stats = [
  { label: "Total Ideas", value: "24", change: "+12%", icon: Lightbulb },
  { label: "Active Projects", value: "08", change: "+8%", icon: FolderKanban },
  { label: "Pending Tasks", value: "36", change: "12 due soon", icon: CheckCircle2 },
  { label: "Upcoming Meetings", value: "05", change: "This week", icon: CalendarDays }
];

const activities = [
  { name: "Sarah Johnson", action: "submitted a new idea", subject: "AI Customer Support", time: "10 minutes ago" },
  { name: "Michael Chen", action: "completed a task in", subject: "Website Redesign", time: "35 minutes ago" },
  { name: "Emily Davis", action: "started a discussion in", subject: "Product Team", time: "1 hour ago" },
  { name: "David Wilson", action: "created a new project", subject: "Mobile Application", time: "2 hours ago" }
];

const tasks = [
  { title: "Complete dashboard UI", project: "WorkSphere", priority: "High", status: "In Progress" },
  { title: "Review submitted ideas", project: "Innovation", priority: "Medium", status: "Pending" },
  { title: "Prepare project documentation", project: "Website Redesign", priority: "Low", status: "Pending" }
];

function DashboardPage() {
  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm text-[#89938B]">Wednesday, December 23, 2026</p>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome to your workspace 👋
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            Here's what's happening across your organisation today.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]">
          <Plus size={18} /> Quick action
        </button>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, change, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-[#E4EDE6] bg-white p-5 shadow-[0_2px_12px_rgba(20,50,30,0.025)]">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm text-[#788179]">{label}</span>
              <div className="rounded-xl bg-[#EAF8F0] p-2.5 text-[#00A94F]">
                <Icon size={19} />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold tracking-tight">{value}</span>
              <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#00A94F]">
                <ArrowUpRight size={14} /> {change}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-[#E4EDE6] bg-white p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold">Recent Activities</h3>
              <p className="mt-1 text-xs text-[#929B94]">
                Latest updates from your workspace
              </p>
            </div>
            <button className="rounded-lg p-2 text-[#929B94] hover:bg-[#F5F9F5]">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF8F0] text-xs font-bold text-[#00A94F]">
                  {activity.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-6">
                    <span className="font-semibold">{activity.name}</span>{" "}
                    {activity.action}{" "}
                    <span className="font-semibold text-[#00A94F]">{activity.subject}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#9AA49C]">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E4EDE6] bg-white p-5 md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold">My Tasks</h3>
              <p className="mt-1 text-xs text-[#929B94]">Your current assignments</p>
            </div>
            <button className="text-xs font-semibold text-[#00A94F]">View all</button>
          </div>

          <div className="space-y-4">
            {tasks.map(task => (
              <div key={task.title} className="rounded-xl border border-[#EDF1ED] p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold">{task.title}</p>
                  <MoreHorizontal size={17} className="shrink-0 text-[#9AA49C]" />
                </div>
                <p className="mt-2 text-[11px] text-[#929B94]">{task.project}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                    task.priority === "High"
                      ? "bg-red-50 text-red-600"
                      : task.priority === "Medium"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-[#F0F4F0] text-[#66716A]"
                  }`}>
                    {task.priority} priority
                  </span>
                  <span className="text-[10px] text-[#788179]">{task.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-[#CDEBD9] bg-gradient-to-r from-[#EAF8F0] to-white p-5 md:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[#00A94F]">
              <Clock3 size={17} />
              <span className="text-xs font-bold">WORKSPACE PRODUCTIVITY</span>
            </div>
            <h3 className="text-lg font-bold">
              Great things happen when teams work together.
            </h3>
            <p className="mt-2 text-sm text-[#788179]">
              Bring your ideas, people and projects together in one place.
            </p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#08C96B] text-white">
            <Sparkles size={28} />
          </div>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
