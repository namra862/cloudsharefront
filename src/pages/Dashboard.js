import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {Download } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  // Fetch files from backend
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/files/list/all")
        const data = await res.json()
        setFiles(data)
      } catch (err) {
        console.error("Error fetching files:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchFiles()
  }, [])

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="p-4 border-b bg-white shadow-sm flex justify-between items-center">
        <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Cloudy Dashboard
        </h1>
        <button
          onClick={() => navigate("/")}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow text-sm"
        >
          Upload File
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Stats Grid */}
       

        {/* Advantages Section */}
        <section className="bg-white rounded-xl shadow p-4">
          <h2 className="text-base font-semibold mb-3">Why Choose Cloudy?</h2>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>⚡ Fast & Secure uploads</li>
            <li>🔗 Share via link or QR</li>
            <li>📱 Mobile-friendly design</li>
            <li>☁️ Reliable cloud storage</li>
          </ul>
          <p className="mt-4 text-xs text-slate-400 text-right italic">
            Developed by <span className="font-semibold text-slate-600">Namra Patel</span>
          </p>
        </section>

        {/* Recent Files (Cards for Mobile) */}
        <section>
          <h2 className="text-base font-semibold mb-3">Recent Uploads</h2>
          {loading ? (
            <p className="text-slate-500 text-sm">Loading files...</p>
          ) : files.length === 0 ? (
            <p className="text-slate-500 text-sm">No files uploaded yet.</p>
          ) : (
            <div className="space-y-3">
              {files.slice(0, 5).map((file, i) => (
                <motion.div
                  key={file._id}
                  className="bg-white rounded-xl shadow p-3 flex justify-between items-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div>
                    <p className="font-medium text-sm truncate">{file.filename}</p>
                    <p className="text-xs text-slate-500">
                      {formatFileSize(file.length || file.size || 0)} •{" "}
                      {new Date(file.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                  <a
                    href={`http://localhost:5000/api/files/${file._id}`}
                    className="flex items-center gap-1 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs shadow"
                  >
                    <Download className="w-3 h-3" /> Download
                  </a>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}



function formatFileSize(bytes) {
  if (bytes === 0) return "0 B"
  const sizes = ["B", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return (bytes / Math.pow(1024, i)).toFixed(1) + " " + sizes[i]
}
