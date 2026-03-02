import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogService } from '../services/api';
import type { BlogPost } from '../types/Blog';

export default function BlogFeeds() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await blogService.getAllPosts();
   
        setPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to post feeds..:", error);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  if (loading) return <div className="p-10 text-center">Article...</div>;

  return (
    <div className="bg-white max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-10 text-gray-900">Blog Feeds</h1>
      
      {posts.length === 0 ? (
        <p className="text-gray-500">No article have been publish yet..</p>
      ) : (
        <div className="grid gap-8">
          {posts.map((post) => (
            <article key={post.objectId} className="bg-[#899388] p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h2 className="text-2xl font-bold text-zinc-800 mb-2">{post.title}</h2>
              <div className="text-sm text-white mb-4">
                By <span className="font-medium text-gray-700">{post.author}</span> • {post.publishedDate}
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                {post.content.length > 150 ? post.content.substring(0, 150) + "..." : post.content}
              </p>
              <Link 
                to={`/feeds/${post.objectId}`} 
                className="text-zinc-800 font-semibold hover:text-black inline-flex items-center"
              >
                Read more...<span className="ml-1">→</span>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}