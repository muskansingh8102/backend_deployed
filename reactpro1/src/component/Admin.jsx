
import React, { useEffect, useState } from "react";
import { useAuth } from "../context-api/AuthContext";

function Admin() {
  const { token } = useAuth();

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // Backend error message
  const [error, setError] = useState("");

  // Get posts
  const getPosts = async () => {
    try {
      const response = await fetch("https://backend-deployed-iacv.onrender.com/api/fetch");

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setPosts(data.todos);
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  // Create / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      let response;

      if (editId) {
        response = await fetch(
          `https://backend-deployed-iacv.onrender.com/api/update/${editId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              title,
              description,
            }),
          }
        );
      } else {
        response = await fetch(
          "https://backend-deployed-iacv.onrender.com/api/send",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              title,
              description,
            }),
          }
        );
      }

      const data = await response.json();

      // This will catch:
      // { error: "Admin Only" }
      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setTitle("");
      setDescription("");
      setEditId(null);

      getPosts();
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  // Edit
  const editPost = (post) => {
    setEditId(post._id);
    setTitle(post.title);
    setDescription(post.description);
    setError("");
  };

  // Delete
  const deletePost = async (id) => {
    setError("");

    try {
      const response = await fetch(
        `https://backend-deployed-iacv.onrender.com/api/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      getPosts();
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Backend Error */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <p className="font-medium text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
            Administration
          </p>

          <h1 className="text-3xl font-bold text-slate-900 mt-1">
            Admin Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your posts from one place.
          </p>
        </div>

        {/* Your existing form */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mb-10">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                {editId ? "Update Post" : "Create New Post"}
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {editId
                  ? "Update the selected post."
                  : "Add a new post to your collection."}
              </p>
            </div>

            <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <span className="text-emerald-600 text-lg font-bold">
                +
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title
                </label>

                <input
                  type="text"
                  placeholder="Enter post title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>

                <textarea
                  placeholder="Enter post description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="1"
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none"
                />
              </div>

            </div>

            <div className="flex gap-3 mt-6">

              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-lg transition shadow-sm"
              >
                {editId ? "Update Post" : "Create Post"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    setTitle("");
                    setDescription("");
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-6 py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              )}

            </div>
          </form>
        </div>

        {/* Posts Header */}
        <div className="flex items-center justify-between mb-6">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              All Posts
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage your existing posts.
            </p>
          </div>

          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg text-sm font-semibold">
            {posts.length} Posts
          </div>

        </div>

        {/* Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {posts.map((post) => (
            <div
              key={post._id}
              className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition"
            >

              <div className="flex items-start justify-between mb-4">

                <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <span className="text-emerald-600 font-bold">
                    {post.title?.charAt(0).toUpperCase()}
                  </span>
                </div>

                <span className="text-xs font-medium text-slate-400">
                  POST
                </span>

              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-2 capitalize">
                {post.title}
              </h3>

              <p className="text-slate-600 text-sm leading-6 mb-5">
                {post.description}
              </p>

              {post.createdBy && (
                <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mb-5">

                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-xs font-bold text-emerald-700">
                      {post.createdBy.username?.charAt(0).toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Created by
                    </p>

                    <p className="text-sm font-medium text-slate-700">
                      {post.createdBy.username}
                    </p>
                  </div>

                </div>
              )}

              <div className="flex gap-3">

                <button
                  onClick={() => editPost(post)}
                  className="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium px-4 py-2.5 rounded-lg transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => deletePost(post._id)}
                  className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-medium px-4 py-2.5 rounded-lg transition"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );

}
export default Admin;