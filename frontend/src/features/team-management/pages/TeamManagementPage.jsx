import { useMemo, useState } from "react";
import {
  Users, UserPlus, Search, Pencil, Trash2, X, Building2,
  ShieldCheck, Mail, Briefcase, CheckCircle2,
  UserCheck, UserX, MoreHorizontal
} from "lucide-react";

const initialMembers = [
  { id: 1, name: "Mohamed Farook", email: "", department: "Management", role: "Founder / CEO", access: "Admin", status: "Active", joined: "—" },
  { id: 2, name: "Naresh Kumar", email: "", department: "Business Development", role: "Business Development Lead", access: "Member", status: "Active", joined: "—" },
  { id: 3, name: "Srivarshan", email: "", department: "Business Development", role: "Business Development Lead", access: "Member", status: "Active", joined: "—" },
  { id: 4, name: "Negeshkar", email: "", department: "Finance & Administration", role: "Finance & Administration Lead", access: "Member", status: "Active", joined: "—" },
  { id: 5, name: "Dharun Kumar", email: "", department: "Brand & Marketing", role: "Brand & LinkedIn Lead", access: "Member", status: "Active", joined: "—" },
  { id: 6, name: "Riyaz", email: "", department: "Operations", role: "Operations Lead", access: "Member", status: "Active", joined: "—" },
  { id: 7, name: "Kishore", email: "", department: "Research & Product", role: "Research & Product Strategy Lead", access: "Member", status: "Active", joined: "—" },
  { id: 8, name: "Jeyachandran", email: "", department: "Client Success", role: "Client Success Lead", access: "Member", status: "Active", joined: "—" },
  { id: 9, name: "Sanjay", email: "", department: "Partnerships", role: "Partnerships & Proposals Lead", access: "Member", status: "Active", joined: "—" },
  { id: 10, name: "Dharshini", email: "", department: "Digital Marketing", role: "Digital Marketing Lead", access: "Member", status: "Active", joined: "—" },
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
  email: "",
  department: "Management",
  role: "",
  access: "Member",
  status: "Active"
};

const inputClass = "w-full rounded-xl border border-[#DDEBE1] bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#08C96B] focus:ring-2 focus:ring-[#08C96B]/10";
const labelClass = "mb-1.5 block text-sm font-medium text-[#454D47]";

function TeamManagementPage() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const query = search.toLowerCase();

      return (
        (
          member.name.toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query) ||
          member.role.toLowerCase().includes(query) ||
          member.department.toLowerCase().includes(query)
        ) &&
        (departmentFilter === "All" || member.department === departmentFilter) &&
        (statusFilter === "All" || member.status === statusFilter)
      );
    });
  }, [members, search, departmentFilter, statusFilter]);

  const activeCount = members.filter(member => member.status === "Active").length;
  const inactiveCount = members.length - activeCount;
  const departmentCount = new Set(members.map(member => member.department)).size;

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEdit = member => {
    setEditingId(member.id);
    setForm({
      name: member.name,
      email: member.email,
      department: member.department,
      role: member.role,
      access: member.access,
      status: member.status
    });
    setError("");
    setSelectedMember(null);
    setShowForm(true);
  };

  const saveMember = event => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.role.trim()) {
      setError("Name and job role are required.");
      return;
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      setError("Enter a valid email address.");
      return;
    }

    const duplicate = form.email.trim() && members.some(member =>
      member.email.toLowerCase() === form.email.trim().toLowerCase() &&
      member.id !== editingId
    );

    if (duplicate) {
      setError("A team member with this email already exists.");
      return;
    }

    if (editingId) {
      setMembers(current =>
        current.map(member =>
          member.id === editingId
            ? {
                ...member,
                ...form,
                name: form.name.trim(),
                email: form.email.trim()
              }
            : member
        )
      );
    } else {
      setMembers(current => [
        {
          id: Date.now(),
          ...form,
          name: form.name.trim(),
          email: form.email.trim(),
          joined: new Date().toISOString().slice(0, 10)
        },
        ...current
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const deleteMember = id => {
    const member = members.find(item => item.id === id);
    if (!member) return;

    if (window.confirm(`Delete ${member.name} from the team? This cannot be undone.`)) {
      setMembers(current => current.filter(item => item.id !== id));
      setSelectedMember(null);
    }
  };

  const toggleStatus = member => {
    setMembers(current =>
      current.map(item =>
        item.id === member.id
          ? {
              ...item,
              status: item.status === "Active" ? "Inactive" : "Active"
            }
          : item
      )
    );

    setSelectedMember(null);
  };

  const initials = name =>
    name
      .split(" ")
      .map(part => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm text-[#788179]">
            Workspace / Team Management
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-[#171A18] md:text-3xl">
            Team Management
          </h1>

          <p className="mt-1 text-sm text-[#788179]">
            Manage your people, departments, roles and workspace access.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <UserPlus size={18} />
          Add Team Member
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Members", value: members.length, icon: Users },
          { title: "Active Members", value: activeCount, icon: UserCheck },
          { title: "Inactive Members", value: inactiveCount, icon: UserX },
          { title: "Departments", value: departmentCount, icon: Building2 }
        ].map(item => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#DDEBE1] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#788179]">{item.title}</p>

                <span className="rounded-xl bg-[#EAF8F0] p-2.5 text-[#00A94F]">
                  <Icon size={19} />
                </span>
              </div>

              <p className="mt-3 text-3xl font-bold text-[#171A18]">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Members Table */}
      <div className="rounded-2xl border border-[#DDEBE1] bg-white p-4 md:p-5">

        {/* Search and Filters */}
        <div className="mb-5 flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#788179]"
              size={18}
            />

            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search by name, email, role or department..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={event => setDepartmentFilter(event.target.value)}
            className={`${inputClass} lg:w-56`}
          >
            <option value="All">All Departments</option>
            {departments.map(department => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
            className={`${inputClass} lg:w-44`}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-[#171A18]">
            Team Members
          </h2>

          <span className="text-xs text-[#788179]">
            {filteredMembers.length} members found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-[#DDEBE1] text-xs uppercase tracking-wide text-[#788179]">
                <th className="px-3 py-3 font-semibold">Member</th>
                <th className="px-3 py-3 font-semibold">Department</th>
                <th className="px-3 py-3 font-semibold">Job Role</th>
                <th className="px-3 py-3 font-semibold">Access</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMembers.map(member => (
                <tr
                  key={member.id}
                  className="border-b border-[#EEF3EF] last:border-0 hover:bg-[#F8FAF8]"
                >
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF8F0] text-sm font-bold text-[#00A94F]">
                        {initials(member.name)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#171A18]">
                          {member.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#788179]">
                          {member.email || "Email not added"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 text-sm text-[#454D47]">
                    {member.department}
                  </td>

                  <td className="px-3 py-4 text-sm text-[#454D47]">
                    {member.role}
                  </td>

                  <td className="px-3 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#454D47]">
                      <ShieldCheck size={14} />
                      {member.access}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        member.status === "Active"
                          ? "bg-[#EAF8F0] text-[#008B4B]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex justify-end gap-1">
                      <button
                        title="View details"
                        onClick={() => setSelectedMember(member)}
                        className="rounded-lg p-2 text-[#788179] hover:bg-[#EAF8F0] hover:text-[#00A94F]"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      <button
                        title="Edit member"
                        onClick={() => openEdit(member)}
                        className="rounded-lg p-2 text-[#788179] hover:bg-[#EAF8F0] hover:text-[#00A94F]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete member"
                        onClick={() => deleteMember(member.id)}
                        className="rounded-lg p-2 text-[#788179] hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="py-12 text-center text-sm text-[#788179]"
                  >
                    No team members match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Member Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#171A18]">
                  {editingId ? "Edit Team Member" : "Add Team Member"}
                </h2>

                <p className="mt-1 text-sm text-[#788179]">
                  Enter the member's workspace information.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-[#788179] hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveMember} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input
                    className={inputClass}
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>Department</label>
                  <select
                    className={inputClass}
                    value={form.department}
                    onChange={e => setForm({ ...form, department: e.target.value })}
                  >
                    {departments.map(department => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Job Role *</label>
                  <input
                    className={inputClass}
                    value={form.role}
                    onChange={e => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Software Developer"
                  />
                </div>

                <div>
                  <label className={labelClass}>Workspace Access</label>
                  <select
                    className={inputClass}
                    value={form.access}
                    onChange={e => setForm({ ...form, access: e.target.value })}
                  >
                    <option>Member</option>
                    <option>Admin</option>
                    <option>Viewer</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Account Status</label>
                  <select
                    className={inputClass}
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-[#DDEBE1] pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[#DDEBE1] px-4 py-2.5 text-sm font-medium text-[#454D47] hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#08C96B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00A94F]"
                >
                  {editingId ? "Save Changes" : "Add Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Details Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={event => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF8F0] font-bold text-[#00A94F]">
                  {initials(selectedMember.name)}
                </div>

                <div>
                  <h2 className="font-bold text-[#171A18]">
                    {selectedMember.name}
                  </h2>

                  <p className="text-sm text-[#788179]">
                    {selectedMember.role}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedMember(null)}
                className="rounded-lg p-2 text-[#788179] hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 border-y border-[#DDEBE1] py-5 text-sm">

              <p className="flex items-center gap-3 text-[#454D47]">
                <Mail size={17} className="shrink-0 text-[#00A94F]" />
                {selectedMember.email || "Email not provided"}
              </p>

              <p className="flex items-center gap-3 text-[#454D47]">
                <Building2 size={17} className="shrink-0 text-[#00A94F]" />
                {selectedMember.department}
              </p>

              <p className="flex items-center gap-3 text-[#454D47]">
                <Briefcase size={17} className="shrink-0 text-[#00A94F]" />
                {selectedMember.role}
              </p>

              <p className="flex items-center gap-3 text-[#454D47]">
                <ShieldCheck size={17} className="shrink-0 text-[#00A94F]" />
                {selectedMember.access} access
              </p>

              <p className="flex items-center gap-3 text-[#454D47]">
                <CheckCircle2 size={17} className="shrink-0 text-[#00A94F]" />
                {selectedMember.status}
              </p>

              <p className="text-xs text-[#788179]">
                Joined: {selectedMember.joined}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                onClick={() => toggleStatus(selectedMember)}
                className="rounded-xl border border-[#DDEBE1] px-3 py-2 text-sm font-medium text-[#454D47] hover:bg-[#EAF8F0]"
              >
                {selectedMember.status === "Active" ? "Deactivate" : "Activate"}
              </button>

              <button
                onClick={() => openEdit(selectedMember)}
                className="rounded-xl bg-[#08C96B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#00A94F]"
              >
                Edit Member
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default TeamManagementPage;
