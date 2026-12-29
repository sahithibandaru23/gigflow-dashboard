import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layers, LogOut } from "lucide-react";

import SummaryCards from "../components/SummaryCards";
import JobsTable from "../components/JobsTable";
import JobFilters from "../components/JobFilters";
import Pagination from "../components/Pagination";

import initialJobs from "../data/jobs.json";
import type { Job } from "../types/job";

function Dashboard() {
  const [jobs] = useState<Job[]>(initialJobs as Job[]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  }

  // Search by title or client
  const searchedJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.trim().toLowerCase()) ||
    job.client.toLowerCase().includes(search.trim().toLowerCase())
  );

  // Filter by status
  const filteredJobs = searchedJobs.filter((job) =>
    status === "All" || job.status === status
  );

  // Create a copy before sorting
  const sortedJobs = [...filteredJobs];

  if (sortBy === "budget-asc") {
    sortedJobs.sort((a, b) => a.budget - b.budget);
  }

  if (sortBy === "budget-desc") {
    sortedJobs.sort((a, b) => b.budget - a.budget);
  }

  if (sortBy === "date-asc") {
    sortedJobs.sort((a, b) =>
      a.dueDate.localeCompare(b.dueDate)
    );
  }

  if (sortBy === "date-desc") {
    sortedJobs.sort((a, b) =>
      b.dueDate.localeCompare(a.dueDate)
    );
  }

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(sortedJobs.length / pageSize)
  );

  const activePage = Math.min(currentPage, totalPages);

  const startIndex = (activePage - 1) * pageSize;

  const displayedJobs = sortedJobs.slice(
    startIndex,
    startIndex + pageSize
  );

  // Reset page when search changes
  function handleSearchChange(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  // Reset page when status changes
  function handleStatusChange(value: string) {
    setStatus(value);
    setCurrentPage(1);
  }

  // Reset page when sorting changes
  function handleSortChange(value: string) {
    setSortBy(value);
    setCurrentPage(1);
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

        <section className="mt-8 space-y-4">

          <h2 className="text-xl font-bold">
            All Jobs
          </h2>

          <JobFilters
            search={search}
            status={status}
            sortBy={sortBy}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onSortChange={handleSortChange}
          />

          <JobsTable jobs={displayedJobs} />

          <Pagination
            currentPage={activePage}
            totalPages={totalPages}
            totalJobs={sortedJobs.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />

        </section>

      </main>

    </div>
  );
}

export default Dashboard;