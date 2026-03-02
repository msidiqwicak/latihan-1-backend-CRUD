import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-[#899388] shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/feeds" className="text-2xl font-black text-zinc-800 tracking-tighter">
          BLOG.EXERCISE
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/feeds" className="text-gray-600 hover:text-black font-medium">Feeds</Link>
          <Link to="/admin/dashboard" className="bg-zinc-800 text-white px-5 py-2 rounded-full hover:bg-zinc-500 transition font-semibold">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}