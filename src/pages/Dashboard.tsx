import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layers, LogOut } from "lucide-react";

import SummaryCards from "../components/SummaryCards";
import JobsTable from "../components/JobsTable";

import initialJobs from "../data/jobs.json";
import type { Job } from "../types/job";

function Dashboard() {
  const [jobs] = useState<Job[]>(initialJobs as Job[]);

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">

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

        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-6">

        <h2 className="text-3xl font-bold text-slate-900">
          Jobs Dashboard
        </h2>

        <p className="mt-2 text-slate-500">
          View and manage all your jobs.
        </p>

        <section className="mt-6">
          <SummaryCards jobs={jobs} />
        </section>

        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold">
            All Jobs
          </h2>

          <JobsTable jobs={jobs} />
        </section>

      </main>

    </div>
  );
}

export default Dashboard;