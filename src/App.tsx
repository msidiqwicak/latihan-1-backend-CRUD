import { BrowserRouter, Routes, Route } from "react-router-dom"
import AdminDashboard from "./pages/AdminDashboard"
import BlogFeeds from "./pages/BlogFeeds"
import BlogDetail from "./pages/BlogDetail"
import Navbar from "./components/Navbar"

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/feeds" element={<BlogFeeds />} />
        <Route path="/feeds/:id" element={<BlogDetail />} />
      </Routes>
    </BrowserRouter>
  )
}