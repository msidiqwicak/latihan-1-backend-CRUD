import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogService } from "../services/api";
import type { BlogPost } from "../types/Blog";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      blogService
        .getPostById(id)
        .then((data) => {
          if (data) {
            setPost(data);
          } else {
            setError(true);
          }
        })
        .catch((err) => {
          console.error("Detail Error:", err);
          setError(true);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Sedang memuat artikel...
      </div>
    );

  if (error || !post)
    return (
      <div className="max-w-2xl mx-auto p-10 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Artikel Tidak Ditemukan!
        </h2>
        <Link
          to="/feeds"
          className="text-blue-500 hover:underline mt-4 inline-block"
        >
          Kembali ke Feeds
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <article className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border">
        <Link
          to="/feeds"
          className="text-gray-400 hover:text-blue-500 mb-6 inline-block transition"
        >
          ← Kembali ke daftar artikel
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-2 text-gray-500 mb-8 pb-6 border-b">
          <span className="font-semibold text-gray-700">{post.author}</span>
          <span>•</span>
          <span>{post.publishedDate}</span>
        </div>

        <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </div>
      </article>
    </div>
  );
}
