import { useAuth, useOrganization } from "@clerk/clerk-react";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";

export default function Dashboard() {
  const { getToken } = useAuth();
  const { organization } = useOrganization();
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Memoize the fetch function so it's stable across renders
  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const res = await axios.get("http://localhost:5000/api/blogs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(res.data);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  }, [getToken]); // getToken is stable from Clerk, so this won't trigger unnecessarily

  // 2. The useEffect now has a stable function to call
  useEffect(() => {
    // We only fetch if the organization actually exists (The Guard ensures this)
    if (organization?.id) {
      fetchBlogs();
    }
  }, [organization?.id, fetchBlogs]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = await getToken();
      await axios.post(
        "http://localhost:5000/api/blogs",
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      // Reset form and refresh list
      setTitle("");
      setContent("");
      await fetchBlogs();
    } catch (err) {
      alert("Failed to create post. Check console.");
      console.error(err);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Workspace: {organization.name}</h1>
        {loading && (
          <span className="text-sm text-blue-500 animate-pulse">
            Updating...
          </span>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-8 p-4 border rounded shadow-sm bg-white"
      >
        <input
          className="w-full mb-2 p-2 border rounded focus:ring-1 focus:ring-blue-500 outline-none"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full mb-2 p-2 border rounded focus:ring-1 focus:ring-blue-500 outline-none"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded transition"
        >
          {loading ? "Posting..." : "Create Post"}
        </button>
      </form>

      <div className="space-y-4 text-left">
        {blogs.length === 0 && !loading && (
          <p className="text-center text-gray-500 py-10">
            No blogs found for this organization.
          </p>
        )}

        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="p-4 border-l-4 border-blue-500 bg-white shadow-sm rounded-r hover:shadow-md transition"
          >
            <h3 className="font-bold text-lg">{blog.title}</h3>
            <p className="text-gray-600 mt-1">{blog.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
