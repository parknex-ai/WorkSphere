import { useMemo, useState } from "react";
import {
  MessageCircle, Heart, Plus, Search, Paperclip, Send,
  MoreHorizontal, X, Lightbulb, FolderKanban, Users
} from "lucide-react";

const initialPosts = [
  {
    id: 1,
    author: "Mohamed Farook",
    initials: "MF",
    department: "Development",
    time: "Today",
    title: "WorkSphere development update",
    content: "The Projects and Tasks module is now implemented with task status management, board view and automatic project progress synchronization.",
    category: "Project Update",
    link: "WorkSphere Development",
    likes: 5,
    liked: false,
    comments: [
      { id: 11, author: "Workspace Admin", text: "Great progress! Keep it up.", replies: [] }
    ]
  },
  {
    id: 2,
    author: "Workspace Admin",
    initials: "WA",
    department: "Management",
    time: "Yesterday",
    title: "Ideas for our next innovation sprint",
    content: "Let's share ideas that could improve our internal workspace and help teams collaborate more effectively.",
    category: "General",
    link: "",
    likes: 8,
    liked: false,
    comments: []
  },
  {
    id: 3,
    author: "Development Team",
    initials: "DT",
    department: "Development",
    time: "2 days ago",
    title: "Upcoming development priorities",
    content: "We are focusing on improving the user experience, completing the remaining workspace modules and preparing for backend integration.",
    category: "Announcement",
    link: "WorkSphere Development",
    likes: 3,
    liked: false,
    comments: []
  }
];

function DiscussionsPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [attachmentError, setAttachmentError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", content: "", category: "General" });
  const [form, setForm] = useState({
    title: "", content: "", category: "General",
    department: "Development", link: "", attachments: []
  });

  const filteredPosts = useMemo(() => posts.filter(post => {
    const matchesSearch =
      `${post.title} ${post.content} ${post.author}`.toLowerCase().includes(search.toLowerCase());
    const matchesDepartment = department === "All" || post.department === department;
    return matchesSearch && matchesDepartment;
  }), [posts, search, department]);

  function createPost(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    setPosts(previous => [{
      id: Date.now(),
      author: "Mohamed Farook",
      initials: "MF",
      department: form.department,
      time: "Just now",
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category,
      link: form.link,
      attachments: form.attachments,
      likes: 0,
      liked: false,
      comments: []
    }, ...previous]);

    setForm({
      title: "", content: "", category: "General",
      department: "Development", link: "", attachments: []
    });
    setAttachmentError("");
    setShowForm(false);
  }

  function toggleLike(postId) {
    setPosts(previous => previous.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }
        : post
    ));
  }

  function addComment(postId) {
    if (!commentText.trim()) return;
    setPosts(previous => previous.map(post =>
      post.id === postId
        ? {
            ...post,
            comments: [...post.comments, {
              id: Date.now(),
              author: "Mohamed Farook",
              text: commentText.trim(),
              replies: []
            }]
          }
        : post
    ));
    setCommentText("");
  }

  function addReply(postId, commentId) {
    if (!replyText.trim()) return;
    setPosts(previous => previous.map(post =>
      post.id === postId
        ? {
            ...post,
            comments: post.comments.map(comment =>
              comment.id === commentId
                ? {
                    ...comment,
                    replies: [...comment.replies, {
                      id: Date.now(),
                      author: "Mohamed Farook",
                      text: replyText.trim()
                    }]
                  }
                : comment
            )
          }
        : post
    ));
    setReplyText("");
    setReplyTo(null);
  }

  function startEdit(post) {
    setEditingPost(post.id);
    setEditForm({
      title: post.title,
      content: post.content,
      category: post.category
    });
  }

  function saveEdit(event) {
    event.preventDefault();
    if (!editForm.title.trim() || !editForm.content.trim()) return;

    setPosts(previous => previous.map(post =>
      post.id === editingPost
        ? { ...post, ...editForm, title: editForm.title.trim(), content: editForm.content.trim() }
        : post
    ));
    setEditingPost(null);
  }

  function deletePost(postId) {
    if (!window.confirm("Are you sure you want to delete this discussion?")) return;
    setPosts(previous => previous.filter(post => post.id !== postId));
  }

  const totalComments = posts.reduce((sum, post) => sum + post.comments.length, 0);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#08A957]">
            Workspace / Collaboration
          </p>
          <h1 className="text-2xl font-bold text-[#171A18] md:text-3xl">Discussions</h1>
          <p className="mt-1 text-sm text-[#788179]">
            Share updates, exchange ideas and collaborate with your team.
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#08C96B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00A94F]"
        >
          <Plus size={18} /> Start a discussion
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total discussions", value: posts.length, icon: MessageCircle },
          { label: "Total comments", value: totalComments, icon: Users },
          { label: "Departments", value: new Set(posts.map(post => post.department)).size, icon: FolderKanban }
        ].map(item => (
          <div key={item.label} className="rounded-2xl border border-[#DDEBE1] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#788179]">{item.label}</p>
              <span className="rounded-xl bg-[#EAF8F0] p-2 text-[#08A957]">
                <item.icon size={19} />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-[#171A18]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#DDEBE1] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#788179]" />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search discussions..."
              className="w-full rounded-xl border border-[#DDEBE1] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#08C96B]"
            />
          </div>
          <select
            value={department}
            onChange={event => setDepartment(event.target.value)}
            className="rounded-xl border border-[#DDEBE1] bg-white px-4 py-3 text-sm outline-none focus:border-[#08C96B]"
          >
            <option value="All">All departments</option>
            <option value="Development">Development</option>
            <option value="Management">Management</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredPosts.length === 0 && (
          <div className="rounded-2xl border border-[#DDEBE1] bg-white p-10 text-center">
            <MessageCircle className="mx-auto mb-3 text-[#08A957]" size={30} />
            <p className="font-semibold text-[#171A18]">No discussions found</p>
            <p className="mt-1 text-sm text-[#788179]">Try another search or start a discussion.</p>
          </div>
        )}

        {filteredPosts.map(post => (
          <article key={post.id} className="rounded-2xl border border-[#DDEBE1] bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF8F0] text-sm font-bold text-[#008B43]">
                  {post.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#171A18]">{post.author}</p>
                  <p className="mt-0.5 text-xs text-[#788179]">{post.department} | {post.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#EAF8F0] px-3 py-1 text-xs font-medium text-[#008B43]">
                  {post.category}
                </span>
                {post.author === "Mohamed Farook" && (
                  <div className="flex gap-1">
                    <button onClick={() => startEdit(post)} className="rounded-lg px-2 py-1 text-xs font-medium text-[#008B43] hover:bg-[#EAF8F0]">
                      Edit
                    </button>
                    <button onClick={() => deletePost(post.id)} className="rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50">
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>

            <h2 className="mt-5 text-lg font-bold text-[#171A18]">{post.title}</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#59635C]">{post.content}</p>

            {post.attachments?.length > 0 && (
              <div className="mt-3 space-y-2">
                {post.attachments.map((file, index) => (
                  <div key={index} className="inline-flex items-center gap-2 rounded-lg bg-[#F2F8F4] px-3 py-2 text-xs text-[#008B43]">
                    <Paperclip size={14} />
                    {file.name}
                  </div>
                ))}
              </div>
            )}

            {post.link && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#F2F8F4] px-3 py-2 text-xs font-medium text-[#008B43]">
                {post.link.toLowerCase().includes("idea") ? <Lightbulb size={15} /> : <FolderKanban size={15} />}
                Linked to: {post.link}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#EDF2EE] pt-4">
              <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-2 text-sm transition ${post.liked ? "font-semibold text-rose-500" : "text-[#788179] hover:text-rose-500"}`}>
                <Heart size={18} fill={post.liked ? "currentColor" : "none"} />
                {post.likes} Likes
              </button>
              <button onClick={() => setSelectedPost(post)} className="flex items-center gap-2 text-sm text-[#788179] hover:text-[#08A957]">
                <MessageCircle size={18} />
                {post.comments.length} Comments
              </button>
            </div>
          </article>
        ))}
      </div>

      {editingPost !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={saveEdit} className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Edit discussion</h2>
              <button type="button" onClick={() => setEditingPost(null)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F2F8F4]">
                <X size={20} />
              </button>
            </div>
            <label className="mb-2 block text-sm font-semibold">Title</label>
            <input required value={editForm.title} onChange={event => setEditForm({ ...editForm, title: event.target.value })} className="mb-4 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm outline-none focus:border-[#08C96B]" />
            <label className="mb-2 block text-sm font-semibold">Message</label>
            <textarea required rows={5} value={editForm.content} onChange={event => setEditForm({ ...editForm, content: event.target.value })} className="mb-4 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm outline-none focus:border-[#08C96B]" />
            <label className="mb-2 block text-sm font-semibold">Category</label>
            <select value={editForm.category} onChange={event => setEditForm({ ...editForm, category: event.target.value })} className="mb-5 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm">
              <option>General</option>
              <option>Announcement</option>
              <option>Project Update</option>
              <option>Question</option>
            </select>
            <button type="submit" className="w-full rounded-xl bg-[#08C96B] py-3 font-semibold text-white hover:bg-[#00A94F]">
              Save changes
            </button>
          </form>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={createPost} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold">Start a discussion</h2>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F2F8F4]"><X size={20} /></button>
            </div>
            <label className="mb-2 block text-sm font-semibold">Title</label>
            <input required value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="What would you like to discuss?" className="mb-4 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm outline-none focus:border-[#08C96B]" />
            <label className="mb-2 block text-sm font-semibold">Message</label>
            <textarea required rows={5} value={form.content} onChange={event => setForm({ ...form, content: event.target.value })} placeholder="Share your update or thoughts..." className="mb-4 w-full resize-y rounded-xl border border-[#DDEBE1] p-3 text-sm outline-none focus:border-[#08C96B]" />
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Category</label>
                <select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] p-3 text-sm">
                  <option>General</option><option>Announcement</option><option>Project Update</option><option>Question</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Department</label>
                <select value={form.department} onChange={event => setForm({ ...form, department: event.target.value })} className="w-full rounded-xl border border-[#DDEBE1] p-3 text-sm">
                  <option>Development</option><option>Management</option><option>Design</option><option>Marketing</option>
                </select>
              </div>
            </div>
            <label className="mb-2 block text-sm font-semibold">Attachments (optional)</label>
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
              onChange={event => {
                const files = Array.from(event.target.files || []);
                const validTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/jpeg", "image/png", "image/webp"];
                const invalidFile = files.find(file =>
                  !validTypes.includes(file.type) || file.size > 10 * 1024 * 1024
                );

                if (invalidFile) {
                  setAttachmentError("Only PDF, Word and image files up to 10 MB are allowed.");
                  setForm({ ...form, attachments: [] });
                  event.target.value = "";
                  return;
                }

                setAttachmentError("");
                setForm({ ...form, attachments: files.map(file => ({
                  name: file.name,
                  size: file.size
                })) });
              }}
              className="mb-2 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm"
            />
            <p className="mb-2 text-xs text-[#788179]">PDF, DOC, DOCX, JPG, PNG or WEBP. Maximum 10 MB per file.</p>
            {attachmentError && <p className="mb-3 text-xs text-red-600">{attachmentError}</p>}
            {form.attachments.length > 0 && (
              <div className="mb-4 space-y-1">
                {form.attachments.map((file, index) => (
                  <p key={index} className="text-xs text-[#008B43]">ðŸ“Ž {file.name}</p>
                ))}
              </div>
            )}

            <label className="mb-2 block text-sm font-semibold">Link to project or idea (optional)</label>
            <input value={form.link} onChange={event => setForm({ ...form, link: event.target.value })} placeholder="Enter project or idea name" className="mb-5 w-full rounded-xl border border-[#DDEBE1] p-3 text-sm outline-none focus:border-[#08C96B]" />
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#08C96B] py-3 font-semibold text-white hover:bg-[#00A94F]">
              <Send size={17} /> Publish discussion
            </button>
          </form>
        </div>
      )}

      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Discussion comments</h2>
              <button onClick={() => setSelectedPost(null)} className="rounded-lg p-2 text-[#788179] hover:bg-[#F2F8F4]"><X size={20} /></button>
            </div>
            <h3 className="font-semibold">{selectedPost.title}</h3>
            <div className="my-5 space-y-4">
              {posts.find(post => post.id === selectedPost.id)?.comments.map(comment => (
                <div key={comment.id} className="rounded-xl bg-[#F8FAF8] p-4">
                  <p className="text-sm font-semibold">{comment.author}</p>
                  <p className="mt-1 text-sm text-[#59635C]">{comment.text}</p>
                  {comment.replies.map(reply => (
                    <div key={reply.id} className="ml-4 mt-3 border-l-2 border-[#CDEBD9] pl-3">
                      <p className="text-xs font-semibold">{reply.author}</p>
                      <p className="mt-1 text-sm text-[#59635C]">{reply.text}</p>
                    </div>
                  ))}
                  <button onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)} className="mt-3 text-xs font-semibold text-[#008B43]">Reply</button>
                  {replyTo === comment.id && (
                    <div className="mt-2 flex gap-2">
                      <input value={replyText} onChange={event => setReplyText(event.target.value)} placeholder="Write a reply..." className="min-w-0 flex-1 rounded-lg border border-[#DDEBE1] px-3 py-2 text-sm" />
                      <button onClick={() => addReply(selectedPost.id, comment.id)} className="rounded-lg bg-[#08C96B] px-3 text-white"><Send size={16} /></button>
                    </div>
                  )}
                </div>
              ))}
              {posts.find(post => post.id === selectedPost.id)?.comments.length === 0 && (
                <p className="py-6 text-center text-sm text-[#788179]">No comments yet. Start the conversation!</p>
              )}
            </div>
            <div className="flex gap-2 border-t border-[#EDF2EE] pt-4">
              <input value={commentText} onChange={event => setCommentText(event.target.value)} placeholder="Write a comment..." className="min-w-0 flex-1 rounded-xl border border-[#DDEBE1] px-3 py-3 text-sm outline-none focus:border-[#08C96B]" />
              <button onClick={() => addComment(selectedPost.id)} className="rounded-xl bg-[#08C96B] px-4 text-white hover:bg-[#00A94F]"><Send size={18} /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DiscussionsPage;