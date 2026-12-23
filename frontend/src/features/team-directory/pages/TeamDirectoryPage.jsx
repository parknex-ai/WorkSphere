import { useMemo, useState } from "react";
import {
  Search, UserPlus, Pencil, Trash2, X, Mail, Briefcase,
  Building2, MapPin, Award, Users, Filter, Plus, Check
} from "lucide-react";

const initialEmployees = [
  { id: 1, name: "Mohamed Farook", role: "Founder / CEO", department: "Management", email: "", location: "Madurai, India", skills: ["Leadership", "Product Strategy", "Frontend Development"], bio: "Leading Parknex AI and driving product vision, technology and business growth.", status: "Active" },
  { id: 2, name: "Naresh Kumar", role: "Business Development Lead", department: "Business Development", email: "", location: "Madurai, India", skills: ["Business Development", "Client Acquisition", "Sales"], bio: "Driving business development and identifying growth opportunities.", status: "Active" },
  { id: 3, name: "Srivarshan", role: "Business Development Lead", department: "Business Development", email: "", location: "Madurai, India", skills: ["Business Development", "Sales", "Networking"], bio: "Supporting business growth and building new business opportunities.", status: "Active" },
  { id: 4, name: "Negeshkar", role: "Finance & Administration Lead", department: "Finance & Administration", email: "", location: "Madurai, India", skills: ["Finance", "Administration", "Planning"], bio: "Managing financial planning and administrative operations.", status: "Active" },
  { id: 5, name: "Dharun Kumar", role: "Brand & LinkedIn Lead", department: "Brand & Marketing", email: "", location: "Madurai, India", skills: ["Branding", "LinkedIn", "Content Strategy"], bio: "Building the Parknex AI brand and managing LinkedIn presence.", status: "Active" },
  { id: 6, name: "Riyaz", role: "Operations Lead", department: "Operations", email: "", location: "Madurai, India", skills: ["Operations", "Coordination", "Process Management"], bio: "Coordinating operational activities and improving internal processes.", status: "Active" },
  { id: 7, name: "Kishore", role: "Research & Product Strategy Lead", department: "Research & Product", email: "", location: "Madurai, India", skills: ["Research", "Product Strategy", "Analysis"], bio: "Researching opportunities and contributing to product direction.", status: "Active" },
  { id: 8, name: "Jeyachandran", role: "Client Success Lead", department: "Client Success", email: "", location: "Madurai, India", skills: ["Client Relations", "Communication", "Customer Success"], bio: "Supporting client relationships and ensuring successful outcomes.", status: "Active" },
  { id: 9, name: "Sanjay", role: "Partnerships & Proposals Lead", department: "Partnerships", email: "", location: "Madurai, India", skills: ["Partnerships", "Proposals", "Communication"], bio: "Developing partnerships and coordinating business proposals.", status: "Active" },
  { id: 10, name: "Dharshini", role: "Digital Marketing Lead", department: "Digital Marketing", email: "", location: "Madurai, India", skills: ["Digital Marketing", "Social Media", "Campaigns"], bio: "Managing digital marketing activities and online campaigns.", status: "Active" }
];

const departments = [
  "Management",
  "Business Development",
  "Finance & Administration",
  "Brand & Marketing",
  "Operations",
  "Research & Product",
  "Client Success",
  "Partnerships",
  "Digital Marketing",
  "Human Resources"
];

const emptyForm = {
  name: "",
  role: "",
  department: "Management",
  email: "",
  location: "",
  skills: [],
  bio: "",
  status: "Active"
};

const inputClass = "w-full rounded-xl border border-[#DDEBE1] bg-white px-3 py-2.5 text-sm text-[#171A18] outline-none transition focus:border-[#08C96B] focus:ring-2 focus:ring-[#08C96B]/10";
const labelClass = "mb-1.5 block text-sm font-medium text-[#454D47]";

function TeamDirectoryPage() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");

  const filteredEmployees = useMemo(() => {
    const query = search.toLowerCase().trim();

    return employees.filter(employee => {
      const matchesSearch =
        employee.name.toLowerCase().includes(query) ||
        employee.role.toLowerCase().includes(query) ||
        employee.department.toLowerCase().includes(query) ||
        employee.skills.some(skill => skill.toLowerCase().includes(query));

      return (
        matchesSearch &&
        (departmentFilter === "All" || employee.department === departmentFilter) &&
        (statusFilter === "All" || employee.status === statusFilter)
      );
    });
  }, [employees, search, departmentFilter, statusFilter]);

  const activeCount = employees.filter(employee => employee.status === "Active").length;
  const departmentCount = new Set(employees.map(employee => employee.department)).size;

  const initials = name =>
    name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase();

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSkillInput("");
    setError("");
    setShowForm(true);
  };

  const openEdit = employee => {
    setEditingId(employee.id);
    setForm({
      name: employee.name,
      role: employee.role,
      department: employee.department,
      email: employee.email,
      location: employee.location,
      skills: [...employee.skills],
      bio: employee.bio,
      status: employee.status
    });
    setSkillInput("");
    setError("");
    setSelectedEmployee(null);
    setShowForm(true);
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    if (form.skills.some(item => item.toLowerCase() === skill.toLowerCase())) {
      setSkillInput("");
      return;
    }

    setForm(current => ({
      ...current,
      skills: [...current.skills, skill]
    }));
    setSkillInput("");
  };

  const removeSkill = skill => {
    setForm(current => ({
      ...current,
      skills: current.skills.filter(item => item !== skill)
    }));
  };

  const saveEmployee = event => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.role.trim()) {
      setError("Employee name and designation are required.");
      return;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    const duplicate = form.email.trim() && employees.some(employee =>
      employee.email.toLowerCase() === form.email.trim().toLowerCase() &&
      employee.id !== editingId
    );

    if (duplicate) {
      setError("This email address is already assigned to another employee.");
      return;
    }

    const employeeData = {
      ...form,
      name: form.name.trim(),
      role: form.role.trim(),
      email: form.email.trim()
    };

    if (editingId) {
      setEmployees(current => current.map(employee =>
        employee.id === editingId
          ? { ...employee, ...employeeData }
          : employee
      ));
    } else {
      setEmployees(current => [
        { id: Date.now(), ...employeeData },
        ...current
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const deleteEmployee = employee => {
    if (window.confirm(`Delete ${employee.name}'s directory profile?`)) {
      setEmployees(current => current.filter(item => item.id !== employee.id));
      setSelectedEmployee(null);
    }
  };

  const toggleStatus = employee => {
    setEmployees(current => current.map(item =>
      item.id === employee.id
        ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" }
        : item
    ));
    setSelectedEmployee(null);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm text-[#788179]">Workspace / Team Directory</p>
          <h1 className="text-2xl font-bold tracking-tight text-[#171A18] md:text-3xl">
            Team Directory
          </h1>
          <p className="mt-1 text-sm text-[#788179]">
            Discover your people, explore their expertise and connect with your team.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "Total Employees", value: employees.length, icon: Users },
          { title: "Active Employees", value: activeCount, icon: Check },
          { title: "Departments", value: departmentCount, icon: Building2 }
        ].map(item => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="rounded-2xl border border-[#DDEBE1] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#788179]">{item.title}</p>
                <span className="rounded-xl bg-[#EAF8F0] p-2.5 text-[#00A94F]">
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-3 text-3xl font-bold text-[#171A18]">{item.value}</p>
            </div>
          );
        })}
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#788179]" />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search employees, roles, departments or skills..."
            className={`${inputClass} pl-10`}
          />
        </div>

        <div className="relative sm:w-64">
          <Filter size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#788179]" />
          <select
            value={departmentFilter}
            onChange={event => setDepartmentFilter(event.target.value)}
            className={`${inputClass} pl-9`}
          >
            <option value="All">All Departments</option>
            {departments.map(department => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
        </div>

        <select
          value={statusFilter}
          onChange={event => setStatusFilter(event.target.value)}
          className={`${inputClass} sm:w-40`}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Employee cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-[#171A18]">People at Parknex AI</h2>
          <span className="text-xs text-[#788179]">{filteredEmployees.length} employees found</span>
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="rounded-2xl border border-[#DDEBE1] bg-white py-16 text-center">
            <Users size={34} className="mx-auto mb-3 text-[#A5B2A9]" />
            <p className="font-semibold text-[#454D47]">No employees found</p>
            <p className="mt-1 text-sm text-[#788179]">Try changing your search or filters.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredEmployees.map(employee => (
              <div
                key={employee.id}
                className="group rounded-2xl border border-[#DDEBE1] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#B8E5C9] hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF8F0] text-lg font-bold text-[#00A94F]">
                    {initials(employee.name)}
                  </div>

                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    employee.status === "Active"
                      ? "bg-[#EAF8F0] text-[#008B4B]"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {employee.status}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-[#171A18]">{employee.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#00A94F]">{employee.role}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-[#788179]">
                    <Building2 size={15} />
                    {employee.department}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#EEF3EF] pt-4">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#788179]">
                    <Award size={14} /> Skills & Expertise
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {employee.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="rounded-lg bg-[#F1F8F3] px-2.5 py-1 text-xs font-medium text-[#42634D]">
                        {skill}
                      </span>
                    ))}

                    {employee.skills.length > 3 && (
                      <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-[#788179]">
                        +{employee.skills.length - 3}
                      </span>
                    )}

                    {employee.skills.length === 0 && (
                      <span className="text-xs text-[#788179]">No skills added</span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EEF3EF] pt-4">
                  <button
                    onClick={() => setSelectedEmployee(employee)}
                    className="text-sm font-semibold text-[#00A94F] hover:underline"
                  >
                    View Profile
                  </button>

                  <div className="flex gap-1">
                    <button
                      title="Edit profile"
                      onClick={() => openEdit(employee)}
                      className="rounded-lg p-2 text-[#788179] hover:bg-[#EAF8F0] hover:text-[#00A94F]"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      title="Delete profile"
                      onClick={() => deleteEmployee(employee)}
                      className="rounded-lg p-2 text-[#788179] hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit employee modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#171A18]">
                  {editingId ? "Edit Employee Profile" : "Add Employee"}
                </h2>
                <p className="mt-1 text-sm text-[#788179]">Enter employee profile information.</p>
              </div>

              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 text-[#788179] hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveEmployee} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input className={inputClass} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Employee name" />
                </div>

                <div>
                  <label className={labelClass}>Designation *</label>
                  <input className={inputClass} value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Job designation" />
                </div>

                <div>
                  <label className={labelClass}>Department</label>
                  <select className={inputClass} value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
                    {departments.map(department => <option key={department}>{department}</option>)}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" className={inputClass} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@parknex.ai" />
                </div>

                <div>
                  <label className={labelClass}>Location</label>
                  <input className={inputClass} value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, Country" />
                </div>

                <div>
                  <label className={labelClass}>Status</label>
                  <select className={inputClass} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Skills & Expertise</label>
                <div className="flex gap-2">
                  <input
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    className={inputClass}
                    placeholder="Enter a skill and press Add"
                  />
                  <button type="button" onClick={addSkill} className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#EAF8F0] px-3 text-sm font-semibold text-[#008B4B] hover:bg-[#D9F2E3]">
                    <Plus size={16} /> Add
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {form.skills.map(skill => (
                    <span key={skill} className="inline-flex items-center gap-2 rounded-lg bg-[#EAF8F0] px-3 py-1.5 text-xs font-medium text-[#008B4B]">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-600">
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelClass}>About Employee</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                  placeholder="Write a short professional introduction..."
                />
              </div>

              {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

              <div className="flex justify-end gap-3 border-t border-[#DDEBE1] pt-4">
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[#DDEBE1] px-4 py-2.5 text-sm font-medium text-[#454D47] hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="rounded-xl bg-[#08C96B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00A94F]">
                  {editingId ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee profile details */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4" onClick={() => setSelectedEmployee(null)}>
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={event => event.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF8F0] text-xl font-bold text-[#00A94F]">
                  {initials(selectedEmployee.name)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#171A18]">{selectedEmployee.name}</h2>
                  <p className="mt-1 text-sm text-[#00A94F]">{selectedEmployee.role}</p>
                  <span className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${selectedEmployee.status === "Active" ? "bg-[#EAF8F0] text-[#008B4B]" : "bg-gray-100 text-gray-600"}`}>
                    {selectedEmployee.status}
                  </span>
                </div>
              </div>

              <button onClick={() => setSelectedEmployee(null)} className="rounded-lg p-2 text-[#788179] hover:bg-gray-100">
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4 border-y border-[#DDEBE1] py-5 text-sm">
              <div className="flex items-center gap-3 text-[#454D47]">
                <Building2 size={18} className="shrink-0 text-[#00A94F]" />
                {selectedEmployee.department}
              </div>

              <div className="flex items-center gap-3 text-[#454D47]">
                <Mail size={18} className="shrink-0 text-[#00A94F]" />
                {selectedEmployee.email || "Email not provided"}
              </div>

              <div className="flex items-center gap-3 text-[#454D47]">
                <MapPin size={18} className="shrink-0 text-[#00A94F]" />
                {selectedEmployee.location || "Location not provided"}
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 font-semibold text-[#454D47]">
                  <Award size={17} className="text-[#00A94F]" /> Skills & Expertise
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedEmployee.skills.length ? selectedEmployee.skills.map(skill => (
                    <span key={skill} className="rounded-lg bg-[#EAF8F0] px-3 py-1.5 text-xs font-medium text-[#008B4B]">{skill}</span>
                  )) : <span className="text-xs text-[#788179]">No skills added</span>}
                </div>
              </div>

              <div>
                <p className="mb-2 font-semibold text-[#454D47]">About</p>
                <p className="leading-relaxed text-[#788179]">
                  {selectedEmployee.bio || "No introduction has been added yet."}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button onClick={() => toggleStatus(selectedEmployee)} className="rounded-xl border border-[#DDEBE1] px-3 py-2 text-sm font-medium text-[#454D47] hover:bg-[#EAF8F0]">
                {selectedEmployee.status === "Active" ? "Deactivate" : "Activate"}
              </button>

              <button onClick={() => deleteEmployee(selectedEmployee)} className="rounded-xl border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Delete
              </button>

              <button onClick={() => openEdit(selectedEmployee)} className="rounded-xl bg-[#08C96B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#00A94F]">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default TeamDirectoryPage;
