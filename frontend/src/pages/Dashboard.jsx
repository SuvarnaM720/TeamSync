import RecentProjects from "../components/RecentProjects";
import Sidebar from "../components/Sidebar";
import { FolderKanban, CheckCircle2, Clock, Users } from "lucide-react";
import ProjectChart from "../components/ProjectChart";

function Dashboard() {
  const stats = [
    { title: "Total Projects", value: "12", icon: FolderKanban, color: "text-blue-400" },
    { title: "Completed Tasks", value: "48", icon: CheckCircle2, color: "text-green-400" },
    { title: "Pending Tasks", value: "16", icon: Clock, color: "text-yellow-400" },
    { title: "Team Members", value: "08", icon: Users, color: "text-purple-400" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-400 mt-2 mb-8">
          Welcome back! Here's what's happening with your workspace.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex justify-between items-center">
                  <p className="text-slate-400">{stat.title}</p>
                  <Icon className={stat.color} size={23} />
                </div>

                <h2 className="text-3xl font-bold mt-5">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>
        <ProjectChart /> 
        <RecentProjects />
      </main>
    </div>
  );
}

export default Dashboard;