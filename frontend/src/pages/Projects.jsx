
import Sidebar from "../components/Sidebar";
import { Plus, FolderKanban, CalendarDays } from "lucide-react";

const projects = [
  { name: "Website Redesign", description: "Redesign the company website.", status: "In Progress", progress: 85, date: "Dec 25, 2026" },
  { name: "Mobile Application", description: "Develop a mobile application.", status: "In Progress", progress: 60, date: "Dec 28, 2026" },
  { name: "Marketing Dashboard", description: "Create marketing analytics.", status: "Completed", progress: 100, date: "Dec 15, 2026" },
  { name: "Customer Portal", description: "Build a customer management portal.", status: "In Progress", progress: 35, date: "Jan 10, 2027" }
];

function Projects() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-slate-400 mt-2">Manage all your team projects.</p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl flex items-center gap-2">
            <Plus size={18} /> New Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.name} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex justify-between items-center">
                <FolderKanban className="text-blue-400" size={25} />
                <span className="text-xs text-blue-300 bg-blue-500/10 px-3 py-1 rounded-full">
                  {project.status}
                </span>
              </div>

              <h2 className="text-xl font-semibold mt-5">{project.name}</h2>
              <p className="text-slate-400 text-sm mt-2">{project.description}</p>

              <div className="flex justify-between text-sm mt-6 mb-2">
                <span className="text-slate-400">Progress</span>
                <span>{project.progress}%</span>
              </div>

              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${project.progress}%` }} />
              </div>

              <div className="flex items-center gap-2 text-slate-400 text-sm mt-5">
                <CalendarDays size={16} />
                {project.date}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Projects;
