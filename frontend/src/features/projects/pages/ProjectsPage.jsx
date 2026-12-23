import { useMemo, useState } from "react";
import TaskManagement from "../components/TaskManagement";
import {
  FolderKanban,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Plus,
  Search,
  CalendarDays,
  MoreHorizontal,
  X,
  ArrowUpRight
} from "lucide-react";

const initialProjects = [
  {
    id: 1,
    name: "WorkSphere Development",
    description: "Building the internal workspace platform for Parknex AI.",
    category: "Product Development",
    status: "In Progress",
    progress: 65,
    priority: "High",
    owner: "Mohamed Farook",
    deadline: "2027-01-15",
    tasks: 12,
    completedTasks: 8
  },
  {
    id: 2,
    name: "AI Voice Attendance",
    description: "Developing secure voice-based employee attendance verification.",
    category: "AI & Automation",
    status: "In Progress",
    progress: 40,
    priority: "High",
    owner: "Development Team",
    deadline: "2027-01-20",
    tasks: 15,
    completedTasks: 6
  },
  {
    id: 3,
    name: "Parknex Website Revamp",
    description: "Improving the company website and digital brand experience.",
    category: "Web Development",
    status: "Planning",
    progress: 10,
    priority: "Medium",
    owner: "Design Team",
    deadline: "2027-02-10",
    tasks: 10,
    completedTasks: 1
  },
  {
    id: 4,
    name: "Employee Knowledge Hub",
    description: "Creating a centralized internal knowledge-sharing platform.",
    category: "Internal Tools",
    status: "Completed",
    progress: 100,
    priority: "Medium",
    owner: "Product Team",
    deadline: "2026-12-20",
    tasks: 8,
    completedTasks: 8
  }
];

const emptyProject = {
  name: "",
  description: "",
  category: "Product Development",
  priority: "Medium",
  owner: "",
  deadline: ""
};

function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [projectTasks, setProjectTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState(emptyProject);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || project.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, activeFilter]);

  const projectsWithTaskProgress = projects.map(project => {
    const relatedTasks = projectTasks.filter(
      task => Number(task.projectId) === Number(project.id)
    );
    const completedTasks = relatedTasks.filter(
      task => task.status === "Completed"
    ).length;

    return {
      ...project,
      tasks: relatedTasks.length ? relatedTasks.length : (project.tasks || 0),
      completedTasks: relatedTasks.length ? completedTasks : (project.completedTasks || 0),
      progress: relatedTasks.length
        ? Math.round((completedTasks / relatedTasks.length) * 100)
        : (project.progress || 0)
    };
  });

  const totalProjects = projects.length;
  const activeProjects = projects.filter(project => project.status === "In Progress").length;
  const completedProjects = projects.filter(project => project.status === "Completed").length;
  const planningProjects = projects.filter(project => project.status === "Planning").length;

  function handleCreateProject(event) {
    event.preventDefault();

    const newProject = {
      id: Date.now(),
      ...form,
      status: "Planning",
      progress: 0,
      tasks: 0,
      completedTasks: 0
    };

    setProjects(previous => [newProject, ...previous]);
    setForm(emptyProject);
    setShowForm(false);
  }

  function formatDate(date) {
    if (!date) return "No deadline";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  const statusStyles = {
    "In Progress": "bg-blue-50 text-blue-700",
    "Planning": "bg-amber-50 text-amber-700",
    "Completed": "bg-[#EAF8F0] text-[#008B43]"
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#08A957]">
            Workspace / Projects
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#171A18] md:text-3xl">
            Projects & Tasks
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            Organize projects, track progress and manage team deliverables.
          </p>
        </div>

        <button
          onClick={() => {
            setForm(emptyProject);
            setShowForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <Plus size={18} />
          Create Project
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Projects",
            value: totalProjects,
            icon: FolderKanban,
            color: "text-[#08A957]",
            bg: "bg-[#EAF8F0]"
          },
          {
            label: "Active Projects",
            value: activeProjects,
            icon: Clock3,
            color: "text-blue-600",
            bg: "bg-blue-50"
          },
          {
            label: "Completed",
            value: completedProjects,
            icon: CheckCircle2,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
          },
          {
            label: "Planning",
            value: planningProjects,
            icon: AlertCircle,
            color: "text-amber-600",
            bg: "bg-amber-50"
          }
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-2xl border border-[#E4EDE6] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#788179]">{item.label}</p>
                <div className={`rounded-xl p-2.5 ${item.bg}`}>
                  <Icon size={19} className={item.color} />
                </div>
              </div>
              <h2 className="mt-4 text-3xl font-bold text-[#171A18]">{item.value}</h2>
              <p className="mt-1 text-xs text-[#89938B]">Across your workspace</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#E4EDE6] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#171A18]">All Projects</h2>
            <p className="mt-1 text-sm text-[#788179]">
              View and manage your workspace projects.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#89938B]" />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-xl border border-[#DDEBE1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#08C96B]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {["All", "Planning", "In Progress", "Completed"].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeFilter === filter
                  ? "bg-[#EAF8F0] text-[#008B43]"
                  : "bg-[#F8FAF8] text-[#788179] hover:bg-[#EDF4EF]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {projectsWithTaskProgress.filter(project => filteredProjects.some(item => item.id === project.id)).map(project => (
            <div
              key={project.id}
              className="rounded-xl border border-[#E4EDE6] bg-white p-5 transition hover:border-[#B8DFC7] hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="rounded-xl bg-[#EAF8F0] p-3">
                    <FolderKanban size={21} className="text-[#08A957]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#171A18]">{project.name}</h3>
                    <p className="mt-1 text-xs text-[#89938B]">{project.category}</p>
                  </div>
                </div>

                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[project.status] || "bg-gray-100 text-gray-600"}`}>
                  {project.status}
                </span>
              </div>

              <p className="mt-4 line-clamp-2 text-sm leading-6 text-[#788179]">
                {project.description}
              </p>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#59645C]">Project progress</span>
                  <span className="font-bold text-[#171A18]">{project.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#EDF2EE]">
                  <div
                    className="h-full rounded-full bg-[#08C96B] transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1ED] pt-4">
                <div className="flex items-center gap-2 text-xs text-[#788179]">
                  <CalendarDays size={15} />
                  {formatDate(project.deadline)}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#008B43] hover:underline"
                >
                  View project <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-12 text-center">
            <FolderKanban size={32} className="mx-auto text-[#B6C5BA]" />
            <h3 className="mt-3 font-semibold text-[#171A18]">No projects found</h3>
            <p className="mt-1 text-sm text-[#89938B]">
              Try changing your search or status filter.
            </p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#171A18]">Create Project</h2>
                <p className="mt-1 text-sm text-[#788179]">Add a new project to your workspace.</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F1F5F1]">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Project name *</label>
                <input required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="Enter project name" className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Description</label>
                <textarea rows={3} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="What is this project about?" className="w-full resize-none rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Category</label>
                  <select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]">
                    <option>Product Development</option>
                    <option>AI & Automation</option>
                    <option>Web Development</option>
                    <option>Internal Tools</option>
                    <option>Research</option>
                    <option>Marketing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Priority</label>
                  <select value={form.priority} onChange={event => setForm({ ...form, priority: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Project owner</label>
                  <input value={form.owner} onChange={event => setForm({ ...form, owner: event.target.value })} placeholder="Enter project owner" className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Deadline</label>
                  <input type="date" value={form.deadline} onChange={event => setForm({ ...form, deadline: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#EDF1ED] pt-5">
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[#DDEBE1] px-5 py-2.5 text-sm font-semibold text-[#59645C]">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#08C96B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00A94F]">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <TaskManagement projects={projects} onTasksChange={setProjectTasks} />

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedProject.status]}`}>
                  {selectedProject.status}
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#171A18]">{selectedProject.name}</h2>
              </div>
              <button onClick={() => setSelectedProject(null)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F1F5F1]">
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#788179]">{selectedProject.description}</p>

            <div className="mt-5 space-y-3 rounded-xl bg-[#F8FAF8] p-4 text-sm text-[#59645C]">
              <p><span className="font-semibold text-[#171A18]">Category:</span> {selectedProject.category}</p>
              <p><span className="font-semibold text-[#171A18]">Owner:</span> {selectedProject.owner || "Not assigned"}</p>
              <p><span className="font-semibold text-[#171A18]">Priority:</span> {selectedProject.priority}</p>
              <p><span className="font-semibold text-[#171A18]">Deadline:</span> {formatDate(selectedProject.deadline)}</p>
              <p><span className="font-semibold text-[#171A18]">Tasks:</span> {selectedProject.completedTasks} of {selectedProject.tasks} completed</p>
            </div>

            <div className="mt-5 flex justify-end">
              <button onClick={() => setSelectedProject(null)} className="rounded-xl bg-[#EAF8F0] px-5 py-2.5 text-sm font-semibold text-[#008B43]">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectsPage;