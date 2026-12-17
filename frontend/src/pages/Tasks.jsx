
import Sidebar from "../components/Sidebar";
import { Plus, CircleCheck } from "lucide-react";

const tasks = [
  { title: "Design homepage", project: "Website Redesign", priority: "High", status: "In Progress" },
  { title: "Create login API", project: "Mobile Application", priority: "Medium", status: "Pending" },
  { title: "Test dashboard", project: "Marketing Dashboard", priority: "Low", status: "Completed" },
  { title: "Build user profile", project: "Customer Portal", priority: "High", status: "Pending" }
];

function Tasks() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Tasks</h1>
            <p className="text-slate-400 mt-2">Track and manage your work.</p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl flex items-center gap-2">
            <Plus size={18} /> New Task
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          {tasks.map((task) => (
            <div key={task.title} className="flex flex-wrap justify-between items-center gap-4 p-5 border-b border-slate-800">
              <div>
                <h2 className="font-medium">{task.title}</h2>
                <p className="text-sm text-slate-400 mt-1">{task.project}</p>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="text-slate-400">{task.priority} Priority</span>
                <span className="text-blue-400">{task.status}</span>
                {task.status === "Completed" && (
                  <CircleCheck className="text-green-400" size={19} />
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Tasks;
