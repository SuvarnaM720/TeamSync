import { ArrowUpRight } from "lucide-react";

const projects = [
  { name: "Website Redesign", team: "Design Team", progress: 85, status: "In Progress" },
  { name: "Mobile Application", team: "Development Team", progress: 60, status: "In Progress" },
  { name: "Marketing Dashboard", team: "Marketing Team", progress: 100, status: "Completed" },
  { name: "Customer Portal", team: "Development Team", progress: 35, status: "In Progress" }
];

function RecentProjects() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Recent Projects</h2>
        <button className="text-blue-400 text-sm flex items-center gap-1">
          View All <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.name}>
            <div className="flex justify-between mb-2 gap-3">
              <div>
                <h3 className="font-medium">{project.name}</h3>
                <p className="text-sm text-slate-400">{project.team}</p>
              </div>
              <span className="text-sm text-slate-400">
                {project.progress}%
              </span>
            </div>

            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentProjects;