import { useMemo, useState } from "react";
import {
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  Clock3,
  CheckCircle2,
  XCircle,
  MessageSquare,
  ArrowUpRight,
  Paperclip,
  X
} from "lucide-react";

const initialIdeas = [
  {
    id: 1,
    title: "AI-Powered Customer Support Assistant",
    description: "Build an intelligent assistant that understands customer queries and provides instant, context-aware responses.",
    category: "Artificial Intelligence",
    author: "Sarah Johnson",
    date: "Dec 20, 2026",
    status: "Under Review",
    comments: 8
  },
  {
    id: 2,
    title: "Smart Employee Wellness Platform",
    description: "A platform that helps employees track their wellness activities and access workplace wellness resources.",
    category: "Employee Experience",
    author: "Michael Chen",
    date: "Dec 18, 2026",
    status: "Approved",
    comments: 12
  },
  {
    id: 3,
    title: "Automated Internal Knowledge Hub",
    description: "Centralise company documentation and make internal information easier to discover.",
    category: "Productivity",
    author: "Emily Davis",
    date: "Dec 16, 2026",
    status: "New",
    comments: 4
  },
  {
    id: 4,
    title: "Green Office Initiative",
    description: "Introduce digital processes to reduce paper usage and improve sustainability across departments.",
    category: "Sustainability",
    author: "David Wilson",
    date: "Dec 14, 2026",
    status: "Rejected",
    comments: 3
  }
];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  "Under Review": "bg-amber-50 text-amber-700",
  Approved: "bg-[#EAF8F0] text-[#008B43]",
  Rejected: "bg-red-50 text-red-600"
};

function IdeasPage() {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [editingIdeaId, setEditingIdeaId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [ideaComments, setIdeaComments] = useState({});
  const [commentText, setCommentText] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [attachmentError, setAttachmentError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    problem: ""
  });

  const counts = {
    total: ideas.length,
    new: ideas.filter(idea => idea.status === "New").length,
    review: ideas.filter(idea => idea.status === "Under Review").length,
    approved: ideas.filter(idea => idea.status === "Approved").length
  };

  const filteredIdeas = useMemo(() => {
    return ideas.filter(idea => {
      const matchesSearch =
        idea.title.toLowerCase().includes(search.toLowerCase()) ||
        idea.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || idea.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [ideas, search, activeFilter]);

  function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files || []);
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    const validFiles = selectedFiles.filter(file =>
      allowedTypes.includes(file.type) && file.size <= 10 * 1024 * 1024
    );

    setAttachments(previous => [...previous, ...validFiles]);
    event.target.value = "";
  }

  function removeAttachment(index) {
    setAttachments(previous =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  }
  function handleSubmit(event) {
    event.preventDefault();

    if (editingIdeaId !== null) {
      setIdeas(previous =>
        previous.map(idea =>
          idea.id === editingIdeaId
            ? {
                ...idea,
                title: form.title.trim(),
                description: form.description.trim(),
                category: form.category,
                problem: form.problem.trim(),
                attachments: attachments
              }
            : idea
        )
      );
      setEditingIdeaId(null);
    } else {
      const newIdea = {
        id: Date.now(),
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        author: "Workspace Admin",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }),
        status: "New",
        comments: 0,
        problem: form.problem.trim(),
                attachments: attachments
      };

      setIdeas(previous => [newIdea, ...previous]);
    }
    setForm({ title: "", description: "", category: "", problem: "" });
    setAttachments([]);
    setShowForm(false);
    setActiveFilter("All");
    setSearch("");
  }

  function handleDeleteIdea() {
    if (!selectedIdea) return;

    const deletedId = selectedIdea.id;

    setIdeas(previous => previous.filter(idea => idea.id !== deletedId));

    setIdeaComments(previous => {
      const updated = { ...previous };
      delete updated[deletedId];
      return updated;
    });

    setSelectedIdea(null);
    setShowDeleteConfirm(false);
  }
  function handleAddComment(event) {
    event.preventDefault();
    const message = commentText.trim();
    if (!message || !selectedIdea) return;

    const newComment = {
      id: Date.now(),
      author: "Workspace Admin",
      message,
      date: new Date().toLocaleString()
    };

    setIdeaComments(previous => ({
      ...previous,
      [selectedIdea.id]: [...(previous[selectedIdea.id] || []), newComment]
    }));

    setIdeas(previous =>
      previous.map(idea =>
        idea.id === selectedIdea.id
          ? { ...idea, comments: idea.comments + 1 }
          : idea
      )
    );

    setSelectedIdea(previous =>
      previous ? { ...previous, comments: previous.comments + 1 } : null
    );
    setCommentText("");
  }
  return (
    <div>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#00A94F]">
            <Lightbulb size={17} />
            Innovation workspace
          </div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Ideas & Innovation
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            Share ideas, solve problems and turn great thinking into action.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <Plus size={18} />
          Submit New Idea
        </button>
      </div>

      <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Ideas", value: counts.total, icon: Lightbulb },
          { label: "New Ideas", value: counts.new, icon: Sparkles },
          { label: "Under Review", value: counts.review, icon: Clock3 },
          { label: "Approved Ideas", value: counts.approved, icon: CheckCircle2 }
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-[#E4EDE6] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#788179]">{label}</p>
              <div className="rounded-xl bg-[#EAF8F0] p-2.5 text-[#00A94F]">
                <Icon size={19} />
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold">{value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-[#E4EDE6] bg-white p-5 md:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold">Explore Ideas</h2>
            <p className="mt-1 text-xs text-[#929B94]">
              Discover what your team is thinking about.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex h-10 items-center gap-2 rounded-xl border border-[#E3EDE6] px-3 sm:w-64">
              <Search size={16} className="text-[#929B94]" />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search ideas..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <select
              value={activeFilter}
              onChange={event => setActiveFilter(event.target.value)}
              className="h-10 rounded-xl border border-[#E3EDE6] bg-white px-3 text-sm outline-none"
            >
              <option value="All">All statuses</option>
              <option value="New">New</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredIdeas.map(idea => (
            <article
              key={idea.id}
              className="rounded-xl border border-[#EDF1ED] p-4 transition hover:border-[#CDEBD9] hover:shadow-sm md:p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F0] text-[#00A94F]">
                    <Lightbulb size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#171A18]">{idea.title}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-[#788179]">
                      {idea.description}
                    </p>
                  </div>
                </div>

                <span className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[idea.status]}`}>
                  {idea.status}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1ED] pt-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#89938B]">
                  <span className="rounded-md bg-[#F3F7F3] px-2.5 py-1.5 font-medium text-[#59645C]">
                    {idea.category}
                  </span>
                  <span>{idea.author}</span>
                  <span>{idea.date}</span>
                </div>

                <button
                  onClick={() => setSelectedIdea(idea)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#00A94F] hover:underline"
                >
                  <MessageSquare size={14} />
                  {idea.comments} comments
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}

          {filteredIdeas.length === 0 && (
            <div className="py-12 text-center">
              <Lightbulb size={30} className="mx-auto text-[#A8B8AC]" />
              <h3 className="mt-3 font-semibold">No ideas found</h3>
              <p className="mt-1 text-sm text-[#929B94]">
                Try another search or change the status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">{editingIdeaId !== null ? "Edit Idea" : "Submit a New Idea"}</h2>
                <p className="mt-1 text-sm text-[#788179]">
                  Tell your team about your innovation.
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-[#788179] hover:bg-[#F3F7F3]"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">Idea title *</label>
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={event => setForm({ ...form, title: event.target.value })}
                  placeholder="Give your idea a clear title"
                  className="w-full rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Problem statement *</label>
                <textarea
                  required
                  rows={3}
                  value={form.problem}
                  onChange={event => setForm({ ...form, problem: event.target.value })}
                  placeholder="What problem are you trying to solve?"
                  className="w-full resize-y rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Idea description *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={event => setForm({ ...form, description: event.target.value })}
                  placeholder="Explain your idea and how it could work..."
                  className="w-full resize-y rounded-xl border border-[#DDEBE1] px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Category *</label>
                <select
                  required
                  value={form.category}
                  onChange={event => setForm({ ...form, category: event.target.value })}
                  className="w-full rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
                >
                  <option value="">Select a category</option>
                  <option>Artificial Intelligence</option>
                  <option>Productivity</option>
                  <option>Employee Experience</option>
                  <option>Technology</option>
                  <option>Sustainability</option>
                  <option>Other</option>
                </select>
              <div className="rounded-xl border border-dashed border-[#CDEBD9] bg-[#F8FAF8] p-4">
                <label className="mb-2 block text-sm font-semibold text-[#171A18]">
                  Supporting attachments
                </label>
                <p className="mb-3 text-xs text-[#788179]">
                  Upload PDF, Word documents or images. Maximum 10 MB per file.
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-[#59645C] file:mr-3 file:rounded-lg file:border-0 file:bg-[#EAF8F0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#008B43]"
                />

                {attachmentError && (
                  <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                    {attachmentError}
                  </p>
                )}

                {attachments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {attachments.map((file, index) => (
                      <div key={`${file.name}-${index}`} className="flex items-center justify-between rounded-lg bg-white p-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">{file.name}</p>
                          <p className="text-[10px] text-[#89938B]">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          className="ml-3 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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
                  Submit Idea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedIdea && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedIdea.status]}`}>
                  {selectedIdea.status}
                </span>
                <h2 className="mt-4 text-xl font-bold">{selectedIdea.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingIdeaId(selectedIdea.id);
                    setForm({
                      title: selectedIdea.title,
                      description: selectedIdea.description,
                      category: selectedIdea.category,
                      problem: selectedIdea.problem || ""
                    });
                    setAttachments(selectedIdea.attachments || []);
                    setSelectedIdea(null);
                    setShowForm(true);
                  }}
                  className="rounded-lg bg-[#EAF8F0] px-3 py-2 text-xs font-semibold text-[#008B43] hover:bg-[#CDEBD9]"
                >
                  Edit Idea
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelectedIdea(null)}
                  aria-label="Close idea details"
                  className="rounded-lg p-2 hover:bg-[#F3F7F3]"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#788179]">
              {selectedIdea.description}
            </p>
            {selectedIdea.problem && (
              <div className="mt-4 rounded-xl bg-[#F5F9F5] p-4">
                <p className="text-xs font-bold text-[#59645C]">PROBLEM STATEMENT</p>
                <p className="mt-2 text-sm text-[#788179]">{selectedIdea.problem}</p>
              </div>
            )}
            {selectedIdea.attachments?.length > 0 && (
              <div className="mt-5 rounded-xl border border-[#DDEBE1] bg-[#F8FAF8] p-4">
                <h3 className="mb-3 text-sm font-bold text-[#171A18]">
                  Supporting Attachments ({selectedIdea.attachments.length})
                </h3>
                <div className="space-y-2">
                  {selectedIdea.attachments.map((file, index) => (
                    <div key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-lg bg-white p-3">
                      <div className="rounded-lg bg-[#EAF8F0] p-2 text-[#008B43]">
                        <Paperclip size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#171A18]">{file.name}</p>
                        <p className="text-[10px] text-[#788179]">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-5 border-t border-[#EDF1ED] pt-4 text-xs text-[#89938B]">
              Submitted by {selectedIdea.author} | {selectedIdea.date}
            </div>            <section className="mt-5 border-t border-[#EDF1ED] pt-5">
              <h3 className="mb-3 text-sm font-bold text-[#171A18]">
                Discussion ({selectedIdea.comments})
              </h3>

              <div className="mb-4 max-h-48 space-y-3 overflow-y-auto">
                {(ideaComments[selectedIdea.id] || []).map(comment => (
                  <div key={comment.id} className="rounded-xl bg-[#F5F9F5] p-3">
                    <div className="flex justify-between gap-2">
                      <span className="text-xs font-semibold">{comment.author}</span>
                      <span className="text-[10px] text-[#89938B]">{comment.date}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#59645C]">{comment.message}</p>
                  </div>
                ))}
                {(ideaComments[selectedIdea.id] || []).length === 0 && (
                  <p className="text-sm text-[#89938B]">No comments yet. Start the discussion.</p>
                )}
              </div>

              <form onSubmit={handleAddComment} className="space-y-3">
                <textarea
                  value={commentText}
                  onChange={event => setCommentText(event.target.value)}
                  placeholder="Write a comment..."
                  rows={2}
                  required
                  className="w-full resize-y rounded-xl border border-[#DDEBE1] px-3 py-2 text-sm outline-none focus:border-[#08C96B]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="rounded-xl bg-[#08C96B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#00A94F]"
                  >
                    Post Comment
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      )}
      {showDeleteConfirm && selectedIdea && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <X size={22} />
            </div>
            <h2 className="text-lg font-bold text-[#171A18]">Delete this idea?</h2>
            <p className="mt-2 text-sm leading-6 text-[#788179]">
              Are you sure you want to delete "{selectedIdea.title}"? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-xl border border-[#DDEBE1] px-4 py-2 text-sm font-semibold text-[#59645C]"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteIdea}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete permanently
              </button>
            </div>
          </div>
        </div>
      )}    </div>
  );
}

export default IdeasPage;




