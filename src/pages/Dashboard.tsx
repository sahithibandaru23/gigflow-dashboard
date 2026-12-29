import { useNavigate } from "react-router-dom";
import { Layers, LogOut } from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="flex items-center justify-between border-b bg-white p-5">

        <div className="flex items-center gap-2 text-indigo-600">
          <Layers size={28} />
          <h1 className="text-2xl font-bold">GigFlow</h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          <LogOut size={18} />
          Logout
        </button>

      </header>

      <main className="p-6">
        <h2 className="text-3xl font-bold text-slate-900">
          Jobs Dashboard
        </h2>

        <p className="mt-2 text-slate-500">
          View and manage all your jobs.
        </p>
      </main>

    </div>
  );
}

export default Dashboard;