
import Sidebar from "../components/Sidebar";
import { UserPlus, Mail, ShieldCheck } from "lucide-react";

const members = [
  { name: "Alex Morgan", role: "Project Manager", email: "alex@example.com", status: "Active" },
  { name: "Sarah Johnson", role: "UI/UX Designer", email: "sarah@example.com", status: "Active" },
  { name: "David Smith", role: "Frontend Developer", email: "david@example.com", status: "Active" },
  { name: "Emily Brown", role: "Backend Developer", email: "emily@example.com", status: "Active" }
];

function Team() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Team Members</h1>
            <p className="text-slate-400 mt-2">Manage your workspace team.</p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl flex items-center gap-2">
            <UserPlus size={18} /> Invite Member
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {members.map((member) => (
            <div key={member.email} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="w-14 h-14 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xl font-bold">
                {member.name.split(" ").map((part) => part[0]).join("")}
              </div>

              <h2 className="text-lg font-semibold mt-4">{member.name}</h2>
              <p className="text-slate-400 text-sm mt-1">{member.role}</p>

              <div className="flex items-center gap-2 text-sm text-slate-400 mt-5">
                <Mail size={16} />
                {member.email}
              </div>

              <div className="flex items-center justify-between mt-5">
                <span className="text-green-400 text-sm">{member.status}</span>
                <ShieldCheck size={18} className="text-blue-400" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Team;
