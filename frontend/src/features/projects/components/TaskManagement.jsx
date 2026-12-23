import { useEffect, useMemo, useState } from "react";
import {
  Plus, Search, ListTodo, LayoutGrid, CalendarDays,
  UserRound, Flag, MoreHorizontal, X, CheckCircle2,
  Clock3, Circle, Trash2, Pencil, ClipboardList
} from "lucide-react";

const statuses = ["To Do", "In Progress", "In Review", "Completed"];

const initialTasks = [
  {
    id: 1,
    title: "Design dashboard interface",
    description: "Create the main dashboard layout and reusable UI elements.",
    projectId: 1,
    assignee: "Mohamed Farook",
    priority: "High",
    deadline: "2026-12-28",
    status: "In Progress"
  },
  {
    id: 2,
    title: "Build project management page",
    description: "Implement project cards, filters and project creation.",
    projectId: 1,
    assignee: "Mohamed Farook",
    priority: "High",
    deadline: "2026-12-30",
    status: "In Review"
  },
  {
    id: 3,
    title: "Create database schema",
    description: "Prepare the database structure for project management.",
    projectId: 2,
    assignee: "Development Team",
    priority: "Medium",
    deadline: "2027-01-05",
    status: "To Do"
  },
  {
    id: 4,
    title: "Prepare project documentation",
    description: "Document the project requirements and implementation.",
    projectId: 3,
    assignee: "Design Team",
    priority: "Low",
    deadline: "2027-01-08",
    status: "Completed"
  }
];

const emptyTask = {
  title: "",
  description: "",
  projectId: "",
  assignee: "",
  priority: "Medium",
  deadline: "",
  status: "To Do"
};

function TaskManagement({ projects = [], onTasksChange }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [view, setView] = useState("List");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState(emptyTask);
  const [draggedTask, setDraggedTask] = useState(null);

  useEffect(() => {
    if (onTasksChange) {
      onTasksChange(tasks);
    }
  }, [tasks, onTasksChange]);

  const projectName = (projectId) =>
    projects.find(project => String(project.id) === String(projectId))?.name
    || "Unassigned project";

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const query = search.toLowerCase();
      const matchesSearch =
        task.title.toLowerCase().includes(query) ||
        task.assignee.toLowerCase().includes(query) ||
        projectName(task.projectId).toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "All" || task.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, activeFilter, projects]);

  const completedCount = tasks.filter(task => task.status === "Completed").length;
  const inProgressCount = tasks.filter(task => task.status === "In Progress").length;
  const todoCount = tasks.filter(task => task.status === "To Do").length;
  const completion = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  function openCreateForm() {
    setEditingTask(null);
    setForm({
      ...emptyTask,
      projectId: projects.length ? String(projects[0].id) : ""
    });
    setShowForm(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setForm({
      ...task,
      projectId: String(task.projectId ?? "")
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const taskData = {
      ...form,
      projectId: form.projectId ? Number(form.projectId) : "",
      title: form.title.trim(),
      assignee: form.assignee.trim()
    };

    if (editingTask) {
      setTasks(previous =>
        previous.map(task =>
          task.id === editingTask.id
            ? { ...task, ...taskData }
            : task
        )
      );
    } else {
      setTasks(previous => [
        { ...taskData, id: Date.now() },
        ...previous
      ]);
    }

    setShowForm(false);
    setEditingTask(null);
    setForm(emptyTask);
  }

  function updateStatus(taskId, status) {
    setTasks(previous =>
      previous.map(task =>
        task.id === taskId ? { ...task, status } : task
      )
    );
  }

  function deleteTask(taskId) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(previous => previous.filter(task => task.id !== taskId));
    }
  }

  function formatDate(date) {
    if (!date) return "No deadline";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  const priorityStyles = {
    High: "bg-red-50 text-red-700",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-emerald-50 text-emerald-700"
  };

  const statusStyles = {
    "To Do": "bg-gray-100 text-gray-700",
    "In Progress": "bg-blue-50 text-blue-700",
    "In Review": "bg-violet-50 text-violet-700",
    Completed: "bg-emerald-50 text-emerald-700"
  };

  function handleDrop(status) {
    if (draggedTask !== null) {
      updateStatus(draggedTask, status);
      setDraggedTask(null);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#08A957]">
            Workspace / Task Management
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#171A18]">
            Manage Tasks
          </h2>
          <p className="mt-1 text-sm text-[#788179]">
            Organize responsibilities and keep track of team progress.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#00A94F]"
        >
          <Plus size={18} /> Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Tasks", value: tasks.length, icon: ListTodo, color: "text-[#08A957]", bg: "bg-[#EAF8F0]" },
          { label: "To Do", value: todoCount, icon: Circle, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "In Progress", value: inProgressCount, icon: Clock3, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Completed", value: completedCount, icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" }
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[#E4EDE6] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#788179]">{item.label}</p>
                <div className={`rounded-xl p-2.5 ${item.bg}`}>
                  <Icon size={19} className={item.color} />
                </div>
              </div>
              <h3 className="mt-4 text-3xl font-bold text-[#171A18]">{item.value}</h3>
              <p className="mt-1 text-xs text-[#89938B]">Across your workspace</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#E4EDE6] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#171A18]">Task Overview</h3>
            <p className="mt-1 text-sm text-[#788179]">
              Overall task completion progress
            </p>
          </div>
          <div className="w-full lg:max-w-xs">
            <div className="mb-2 flex justify-between text-xs">
              <span className="font-medium text-[#59645C]">Completion</span>
              <span className="font-bold text-[#008B43]">{completion}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#EDF2EE]">
              <div
                className="h-full rounded-full bg-[#08C96B] transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E4EDE6] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#171A18]">All Tasks</h3>
            <p className="mt-1 text-sm text-[#788179]">
              Search, filter and manage your tasks.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#89938B]" />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-xl border border-[#DDEBE1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#08C96B]"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {["All", ...statuses].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#EAF8F0] text-[#008B43]"
                    : "bg-[#F8FAF8] text-[#788179] hover:bg-[#EDF4EF]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex rounded-lg bg-[#F3F6F3] p-1">
            <button
              onClick={() => setView("List")}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold ${
                view === "List" ? "bg-white text-[#008B43] shadow-sm" : "text-[#788179]"
              }`}
            >
              <ListTodo size={15} /> List
            </button>
            <button
              onClick={() => setView("Board")}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold ${
                view === "Board" ? "bg-white text-[#008B43] shadow-sm" : "text-[#788179]"
              }`}
            >
              <LayoutGrid size={15} /> Board
            </button>
          </div>
        </div>

        {view === "List" ? (
          <div className="mt-5 space-y-3">
            {filteredTasks.map(task => (
              <div
                key={task.id}
                className="rounded-xl border border-[#E4EDE6] p-4 transition hover:border-[#B8DFC7]"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold text-[#171A18]">{task.title}</h4>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[task.status]}`}>
                        {task.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#788179]">{task.description || "No description provided."}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#788179]">
                      <span className="flex items-center gap-1.5"><ClipboardList size={14} /> {projectName(task.projectId)}</span>
                      <span className="flex items-center gap-1.5"><UserRound size={14} /> {task.assignee || "Unassigned"}</span>
                      <span className="flex items-center gap-1.5"><CalendarDays size={14} /> {formatDate(task.deadline)}</span>
                      <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${priorityStyles[task.priority]}`}><Flag size={12} /> {task.priority}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <select
                      value={task.status}
                      onChange={event => updateStatus(task.id, event.target.value)}
                      className="max-w-32 rounded-lg border border-[#DDEBE1] bg-white px-2 py-2 text-xs outline-none focus:border-[#08C96B]"
                    >
                      {statuses.map(status => <option key={status}>{status}</option>)}
                    </select>
                    <button onClick={() => openEditForm(task)} title="Edit task" className="rounded-lg p-2 text-[#788179] hover:bg-[#EAF8F0] hover:text-[#008B43]">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => deleteTask(task.id)} title="Delete task" className="rounded-lg p-2 text-[#788179] hover:bg-red-50 hover:text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-4">
            {statuses.map(status => {
              const columnTasks = filteredTasks.filter(task => task.status === status);
              return (
                <div
                  key={status}
                  onDragOver={event => event.preventDefault()}
                  onDrop={() => handleDrop(status)}
                  className="min-h-52 rounded-xl bg-[#F6F9F6] p-3"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#454D47]">{status}</h4>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#788179]">
                      {columnTasks.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {columnTasks.map(task => (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={() => setDraggedTask(task.id)}
                        onDragEnd={() => setDraggedTask(null)}
                        className="cursor-grab rounded-xl border border-[#E4EDE6] bg-white p-3 shadow-sm active:cursor-grabbing"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="text-sm font-semibold text-[#171A18]">{task.title}</h5>
                          <button onClick={() => openEditForm(task)} className="shrink-0 rounded-md p-1 text-[#89938B] hover:bg-[#EAF8F0]">
                            <MoreHorizontal size={17} />
                          </button>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#788179]">{task.description || "No description"}</p>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${priorityStyles[task.priority]}`}>
                            {task.priority}
                          </span>
                          <span className="text-[10px] text-[#89938B]">{formatDate(task.deadline)}</span>
                        </div>
                        <p className="mt-3 truncate border-t border-[#EDF1ED] pt-2 text-xs text-[#788179]">
                          <UserRound size={12} className="mr-1 inline" />
                          {task.assignee || "Unassigned"}
                        </p>
                      </div>
                    ))}
                    {columnTasks.length === 0 && (
                      <p className="py-5 text-center text-xs text-[#A0AAA2]">Drop tasks here</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filteredTasks.length === 0 && (
          <div className="py-12 text-center">
            <ClipboardList size={32} className="mx-auto text-[#B6C5BA]" />
            <h4 className="mt-3 font-semibold text-[#171A18]">No tasks found</h4>
            <p className="mt-1 text-sm text-[#89938B]">Try another search or create a new task.</p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#171A18]">
                  {editingTask ? "Edit Task" : "Create Task"}
                </h3>
                <p className="mt-1 text-sm text-[#788179]">
                  {editingTask ? "Update task information." : "Add a new task to your workspace."}
                </p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F1F5F1]">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Task title *</label>
                <input
                  required
                  maxLength={120}
                  value={form.title}
                  onChange={event => setForm({ ...form, title: event.target.value })}
                  placeholder="Enter task title"
                  className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={event => setForm({ ...form, description: event.target.value })}
                  placeholder="Describe the task..."
                  className="w-full resize-none rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Project</label>
                <select
                  value={form.projectId}
                  onChange={event => setForm({ ...form, projectId: event.target.value })}
                  className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                >
                  <option value="">Select a project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Assignee</label>
                  <input
                    value={form.assignee}
                    onChange={event => setForm({ ...form, assignee: event.target.value })}
                    placeholder="Team member name"
                    className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Priority</label>
                  <select
                    value={form.priority}
                    onChange={event => setForm({ ...form, priority: event.target.value })}
                    className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Deadline</label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={event => setForm({ ...form, deadline: event.target.value })}
                    className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Status</label>
                  <select
                    value={form.status}
                    onChange={event => setForm({ ...form, status: event.target.value })}
                    className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                  >
                    {statuses.map(status => <option key={status}>{status}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#EDF1ED] pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[#DDEBE1] px-5 py-2.5 text-sm font-semibold text-[#59645C]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#08C96B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00A94F]"
                >
                  {editingTask ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default TaskManagement;