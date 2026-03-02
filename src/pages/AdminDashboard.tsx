import React, { useEffect, useState } from "react";
import { blogService } from "../services/api";
import type { BlogPost } from "../types/Blog";

export default function AdminDashboard() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<BlogPost>({
    title: "",
    author: "",
    content: "",
    publishedDate: "",
    imageUrl: "", 
  });

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await blogService.getAllPosts();
    
      setPosts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      alert("Terjadi kesalahan saat mengambil data dari server.");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

 
    if (!form.title.trim() || !form.content.trim()) {
      alert("Title and Content cannot be empty!");
      return;
    }

    try {
      console.log("Mengirim data ke Backendless:", form);
      const result = await blogService.createPost(form);
      console.log("Berhasil disimpan:", result);

      alert("Artikel berhasil diterbitkan!");

      setForm({ title: "", author: "", content: "", publishedDate: "" });

      fetchPosts();
    } catch (error) {
      console.error("Error saat submit:", error);
      alert(
        "Failed to post the article. Check console browser (F12) for more detail.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Admin Dashboard
        </h1>

        <div className="bg-[#899388] rounded-xl shadow-md p-6 mb-10 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Create new article</h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-zinc-300"
              placeholder="Article Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-zinc-300"
              placeholder="Author"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
            <input
              type="date"
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-zinc-300"
              value={form.publishedDate}
              onChange={(e) =>
                setForm({ ...form, publishedDate: e.target.value })
              }
            />
            <div className="md:col-span-2">
              <textarea
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-zinc-300"
                placeholder="Content.."
                rows={4}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
            </div>
            <button className="md:col-span-2 bg-zinc-800 hover:bg-[#899399] text-white font-bold py-3 rounded-lg transition shadow-lg">
              Post
            </button>
          </form>
        </div>

        <div className="bg-[#899388] rounded-xl shadow-md overflow-hidden border border-gray-100">
          <table className="w-full text-left">
            <thead className="bg-zinc-800 text-white">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {posts.map((post) => (
                <tr key={post.objectId} className="hover:bg-gray-50">
                  <td className="p-4 font-medium">{post.title}</td>
                  <td className="p-4 text-gray-600">{post.author}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleDelete(post.objectId!)}
                      className="bg-red-100 text-red-600 px-4 py-1 rounded-full hover:bg-red-200 transition"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
