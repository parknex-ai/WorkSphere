import { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Users,
  Video,
  Plus,
  Search,
  MoreHorizontal,
  MapPin,
  X,
  CheckCircle2,
  CalendarCheck,
  Bell
} from "lucide-react";

const initialMeetings = [
  {
    id: 1,
    title: "Weekly Team Sync",
    description: "Discuss weekly progress, blockers and upcoming priorities.",
    date: "2026-12-24",
    time: "10:00",
    duration: "45",
    link: "https://meet.google.com/",
    status: "Upcoming",
    type: "Team Meeting"
  },
  {
    id: 2,
    title: "WorkSphere Product Review",
    description: "Review current product development and feature progress.",
    date: "2026-12-24",
    time: "14:30",
    duration: "60",
    link: "https://meet.google.com/",
    status: "Upcoming",
    type: "Project Review"
  },
  {
    id: 3,
    title: "Design Discussion",
    description: "Discuss the new workspace design and user experience.",
    date: "2026-12-25",
    time: "11:00",
    duration: "30",
    link: "https://meet.google.com/",
    status: "Upcoming",
    type: "Discussion"
  },
  {
    id: 4,
    title: "Project Planning",
    description: "Plan the next development milestones.",
    date: "2026-12-22",
    time: "15:00",
    duration: "45",
    link: "https://meet.google.com/",
    status: "Completed",
    type: "Planning"
  }
];

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  duration: "30",
  link: "",
  type: "Team Meeting",
  reminders: ["1 day before", "15 minutes before"]
};

function MeetingsPage() {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [activeTab, setActiveTab] = useState("All Meetings");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const upcomingCount = meetings.filter(meeting => meeting.status === "Upcoming").length;
  const completedCount = meetings.filter(meeting => meeting.status === "Completed").length;
  const today = new Date().toISOString().slice(0, 10);
  const todayCount = meetings.filter(meeting => meeting.date === today && meeting.status === "Upcoming").length;

  const filteredMeetings = useMemo(() => {
    return meetings.filter(meeting => {
      const matchesSearch =
        meeting.title.toLowerCase().includes(search.toLowerCase()) ||
        meeting.type.toLowerCase().includes(search.toLowerCase());

      const matchesTab =
        activeTab === "All Meetings" ||
        (activeTab === "Upcoming" && meeting.status === "Upcoming") ||
        (activeTab === "Completed" && meeting.status === "Completed");

      return matchesSearch && matchesTab;
    }).sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  }, [meetings, search, activeTab]);

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(meeting) {
    setEditingId(meeting.id);
    setForm({
      title: meeting.title,
      description: meeting.description,
      date: meeting.date,
      time: meeting.time,
      duration: meeting.duration,
      link: meeting.link,
      type: meeting.type,
      reminders: meeting.reminders || ["1 day before", "15 minutes before"]
    });
    setSelectedMeeting(null);
    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const meetingData = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      status: "Upcoming"
    };

    if (editingId !== null) {
      setMeetings(previous =>
        previous.map(meeting =>
          meeting.id === editingId ? { ...meeting, ...meetingData } : meeting
        )
      );
    } else {
      setMeetings(previous => [
        ...previous,
        { ...meetingData, id: Date.now() }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function cancelMeeting() {
    if (!selectedMeeting) return;
    setMeetings(previous =>
      previous.filter(meeting => meeting.id !== selectedMeeting.id)
    );
    setSelectedMeeting(null);
    setShowCancelConfirm(false);
  }

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function formatTime(time) {
    if (!time) return "Not selected";
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;
    return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
  }

  function updateMeetingTime(part, value) {
    const [storedHour = 9, storedMinute = 0] = form.time
      ? form.time.split(":").map(Number)
      : [9, 0];

    let hour = storedHour % 12 || 12;
    let minute = storedMinute;
    let period = storedHour >= 12 ? "PM" : "AM";

    if (part === "hour") hour = Number(value);
    if (part === "minute") minute = Number(value);
    if (part === "period") period = value;

    const hour24 = (hour % 12) + (period === "PM" ? 12 : 0);
    const updatedTime = `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

    setForm(previous => ({ ...previous, time: updatedTime }));
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#08A957]">
            Workspace / Meetings
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#171A18] md:text-3xl">
            Meetings & Schedule
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            Organize team meetings, manage schedules and stay connected.
          </p>
        </div>
        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <Plus size={18} />
          Schedule Meeting
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Meetings", value: meetings.length, icon: CalendarDays },
          { label: "Upcoming Meetings", value: upcomingCount, icon: CalendarCheck },
          { label: "Today's Meetings", value: todayCount, icon: Clock3 },
          { label: "Completed Meetings", value: completedCount, icon: CheckCircle2 }
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[#E2ECE4] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#788179]">{item.label}</p>
                <span className="rounded-xl bg-[#EAF8F0] p-2.5 text-[#08A957]">
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold text-[#171A18]">{item.value.toString().padStart(2, "0")}</p>
              <p className="mt-1 text-xs text-[#89938B]">Workspace overview</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#DDEBE1] bg-[#EAF8F0] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-3 text-[#08A957]">
              <Bell size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#171A18]">Stay on top of your schedule</h2>
              <p className="mt-1 text-sm text-[#59645C]">
                Keep your team aligned with scheduled meetings and timely reminders.
              </p>
            </div>
          </div>
          <button
            onClick={openCreateForm}
            className="shrink-0 rounded-xl border border-[#B8DEC6] bg-white px-4 py-2.5 text-sm font-semibold text-[#008B43] hover:bg-[#F8FAF8]"
          >
            Create a meeting
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E2ECE4] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#171A18]">Your Meetings</h2>
            <p className="mt-1 text-sm text-[#788179]">View and manage your scheduled meetings.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89938B]" />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search meetings..."
                className="w-full rounded-xl border border-[#DDEBE1] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#08C96B] sm:w-56"
              />
            </div>
            <div className="flex rounded-xl bg-[#F3F7F4] p-1">
              {["All Meetings", "Upcoming", "Completed"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    activeTab === tab
                      ? "bg-white text-[#008B43] shadow-sm"
                      : "text-[#788179] hover:text-[#171A18]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {filteredMeetings.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#DDEBE1] py-12 text-center">
              <CalendarDays size={30} className="mx-auto text-[#A7B5AA]" />
              <p className="mt-3 text-sm font-semibold text-[#59645C]">No meetings found</p>
              <p className="mt-1 text-xs text-[#89938B]">Try another search or schedule a new meeting.</p>
            </div>
          ) : filteredMeetings.map(meeting => (
            <button
              key={meeting.id}
              onClick={() => setSelectedMeeting(meeting)}
              className="flex w-full flex-col gap-4 rounded-xl border border-[#E7EEE8] p-4 text-left transition hover:border-[#B8DEC6] hover:bg-[#FBFDFC] sm:flex-row sm:items-center"
            >
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#EAF8F0] text-[#008B43]">
                <span className="text-lg font-bold leading-none">{new Date(`${meeting.date}T00:00:00`).getDate()}</span>
                <span className="mt-1 text-[10px] font-semibold uppercase">{new Date(`${meeting.date}T00:00:00`).toLocaleDateString("en-US", { month: "short" })}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-[#171A18]">{meeting.title}</h3>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    meeting.status === "Upcoming"
                      ? "bg-[#EAF8F0] text-[#008B43]"
                      : "bg-[#F0F2F0] text-[#69736B]"
                  }`}>
                    {meeting.status}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-[#788179]">{meeting.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#788179]">
                  <span className="flex items-center gap-1.5"><Clock3 size={13} />{formatTime(meeting.time)} - {meeting.duration} min</span>
                  <span className="flex items-center gap-1.5"><CalendarDays size={13} />{formatDate(meeting.date)}</span>
                </div>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#008B43]">
                View details <MoreHorizontal size={17} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#171A18]">
                  {editingId !== null ? "Edit Meeting" : "Schedule a Meeting"}
                </h2>
                <p className="mt-1 text-sm text-[#788179]">Enter the meeting details below.</p>
              </div>
              <button onClick={() => setShowForm(false)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F3F7F4]">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Meeting title *</label>
                <input required maxLength={100} value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="e.g. Weekly Team Sync" className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Description</label>
                <textarea rows={3} maxLength={500} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="What will be discussed?" className="w-full resize-none rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Date *</label>
                  <input type="date" required min={today} value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Time *</label>
                  <div className="grid grid-cols-3 gap-2">
                    <select required value={form.time ? String((Number(form.time.split(":")[0]) % 12) || 12) : "9"} onChange={event => updateMeetingTime("hour", event.target.value)} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-3 py-3 text-sm outline-none focus:border-[#08C96B]">
                      {Array.from({ length: 12 }, (_, index) => index + 1).map(hour => (
                        <option key={hour} value={hour}>{String(hour).padStart(2, "0")}</option>
                      ))}
                    </select>
                    <select required value={form.time ? form.time.split(":")[1] : "00"} onChange={event => updateMeetingTime("minute", event.target.value)} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-3 py-3 text-sm outline-none focus:border-[#08C96B]">
                      {Array.from({ length: 60 }, (_, index) => String(index).padStart(2, "0")).map(minute => (
                        <option key={minute} value={minute}>{minute}</option>
                      ))}
                    </select>
                    <select required value={form.time ? (Number(form.time.split(":")[0]) >= 12 ? "PM" : "AM") : "AM"} onChange={event => updateMeetingTime("period", event.target.value)} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-3 py-3 text-sm outline-none focus:border-[#08C96B]">
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Duration</label>
                  <select value={form.duration} onChange={event => setForm({ ...form, duration: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]">
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Meeting type</label>
                  <select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]">
                    <option>Team Meeting</option>
                    <option>Project Review</option>
                    <option>Discussion</option>
                    <option>Planning</option>
                    <option>One-on-One</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#454D47]">Meeting link</label>
                <input type="url" value={form.link} onChange={event => setForm({ ...form, link: event.target.value })} placeholder="https://meet.google.com/..." className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]" />
              </div>
              <div className="rounded-xl border border-[#DDEBE1] bg-[#F8FAF8] p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Bell size={17} className="text-[#08A957]" />
                  <h3 className="text-sm font-semibold text-[#171A18]">Meeting reminders</h3>
                </div>
                <p className="mb-3 text-xs text-[#788179]">Choose when meeting reminders should be sent.</p>
                {["1 day before", "15 minutes before"].map(reminder => (
                  <label key={reminder} className="flex items-center gap-3 py-2 text-sm text-[#454D47]">
                    <input
                      type="checkbox"
                      checked={(form.reminders || []).includes(reminder)}
                      onChange={event => setForm(previous => ({
                        ...previous,
                        reminders: event.target.checked
                          ? [...(previous.reminders || []), reminder]
                          : (previous.reminders || []).filter(item => item !== reminder)
                      }))}
                      className="h-4 w-4 accent-[#08C96B]"
                    />
                    {reminder}
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-3 border-t border-[#EDF1ED] pt-5">
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-[#DDEBE1] px-5 py-2.5 text-sm font-semibold text-[#59645C]">Cancel</button>
                <button type="submit" className="rounded-xl bg-[#08C96B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00A94F]">
                  {editingId !== null ? "Save Changes" : "Schedule Meeting"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101812]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-[#EAF8F0] px-3 py-1 text-xs font-semibold text-[#008B43]">{selectedMeeting.status}</span>
                <h2 className="mt-3 text-xl font-bold text-[#171A18]">{selectedMeeting.title}</h2>
                <p className="mt-1 text-xs text-[#89938B]">{selectedMeeting.type}</p>
              </div>
              <button onClick={() => setSelectedMeeting(null)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F3F7F4]"><X size={20} /></button>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#59645C]">{selectedMeeting.description || "No description provided."}</p>
            <div className="mt-5 space-y-3 rounded-xl bg-[#F8FAF8] p-4 text-sm text-[#454D47]">
              <p className="flex items-center gap-2"><CalendarDays size={17} className="text-[#08A957]" />{formatDate(selectedMeeting.date)}</p>
              <p className="flex items-center gap-2"><Clock3 size={17} className="text-[#08A957]" />{formatTime(selectedMeeting.time)} - {selectedMeeting.duration} minutes</p>
            </div>
            <div className="mt-4 rounded-xl border border-[#DDEBE1] bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <Bell size={16} className="text-[#08A957]" />
                <h3 className="text-sm font-semibold text-[#171A18]">Reminder preferences</h3>
              </div>
              {(selectedMeeting.reminders || []).length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedMeeting.reminders.map(reminder => (
                    <span key={reminder} className="rounded-full bg-[#EAF8F0] px-3 py-1.5 text-xs font-medium text-[#008B43]">
                      {reminder}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#788179]">No reminders selected.</p>
              )}
            </div>
            {selectedMeeting.link && (
              <a href={selectedMeeting.link} target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 rounded-xl border border-[#DDEBE1] p-3 text-sm font-semibold text-[#008B43] hover:bg-[#EAF8F0]">
                <Video size={17} /> Join meeting
              </a>
            )}
            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-[#EDF1ED] pt-5">
              <button onClick={() => openEditForm(selectedMeeting)} className="rounded-xl border border-[#DDEBE1] px-4 py-2.5 text-sm font-semibold text-[#59645C] hover:bg-[#F8FAF8]">Edit</button>
              {selectedMeeting.status === "Upcoming" && (
                <button onClick={() => setShowCancelConfirm(true)} className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100">Cancel meeting</button>
              )}
            </div>
            {showCancelConfirm && (
              <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-700">Cancel this meeting?</p>
                <p className="mt-1 text-xs text-red-600">This will remove it from your meeting list.</p>
                <div className="mt-3 flex justify-end gap-2">
                  <button onClick={() => setShowCancelConfirm(false)} className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600">Keep meeting</button>
                  <button onClick={cancelMeeting} className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white">Confirm cancellation</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default MeetingsPage;
