import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Layers,
  LogOut,
  Plus,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import SummaryCards from "../components/SummaryCards";
import JobsTable from "../components/JobsTable";
import JobFilters from "../components/JobFilters";
import Pagination from "../components/Pagination";
import JobForm from "../components/JobForm";
import DeleteDialog from "../components/DeleteDialog";

import { getJobs, saveJobs } from "../services/jobService";
import type { Job } from "../types/job";

function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const [showForm, setShowForm] = useState(false);

  const [editingJob, setEditingJob] =
    useState<Job | null>(null);

  const [deletingJob, setDeletingJob] =
    useState<Job | null>(null);

  const [message, setMessage] = useState("");

  const pageSize = 10;
  const navigate = useNavigate();

  // Load jobs
  async function loadJobs() {
    setLoading(true);
    setError("");

    try {
      const data = await getJobs();
      setJobs(data);
    } catch {
      setError("Unable to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  
  // Load data when dashboard opens
  useEffect(() => {
    getJobs()
        .then((data) => {
        setJobs(data);
        })
        .catch(() => {
        setError("Unable to load jobs. Please try again.");
        })
        .finally(() => {
        setLoading(false);
        });
    }, []);

  // Save changes and update state
  function updateJobs(updatedJobs: Job[]) {
    try {
      saveJobs(updatedJobs);
      setJobs(updatedJobs);
      setSaveError("");
      return true;
    } catch {
      setSaveError("Unable to save changes. Please try again.");
      return false;
    }
  }

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  }

  function handleAdd() {
    setEditingJob(null);
    setShowForm(true);
    setMessage("");
    setSaveError("");
  }

  function handleEdit(job: Job) {
    setEditingJob(job);
    setShowForm(true);
    setMessage("");
    setSaveError("");
  }

  function handleCloseForm() {
    setShowForm(false);
    setEditingJob(null);
  }

  function handleSave(job: Job) {
    let updatedJobs: Job[];

    if (editingJob) {
      updatedJobs = jobs.map((item) =>
        item.id === job.id ? job : item
      );
    } else {
      updatedJobs = [job, ...jobs];
    }

    const saved = updateJobs(updatedJobs);

    if (!saved) {
      handleCloseForm();
      return;
    }

    if (editingJob) {
      setMessage("Job updated successfully.");
    } else {
      setSearch("");
      setStatus("All");
      setSortBy("default");
      setMessage("Job added successfully.");
    }

    setCurrentPage(1);
    handleCloseForm();
  }

  function handleDelete() {
    if (!deletingJob) return;

    const updatedJobs = jobs.filter(
      (job) => job.id !== deletingJob.id
    );

    const saved = updateJobs(updatedJobs);

    setDeletingJob(null);

    if (!saved) return;

    setCurrentPage(1);
    setMessage("Job deleted successfully.");
  }

  // Search
  const searchedJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(
      search.trim().toLowerCase()
    ) ||
    job.client.toLowerCase().includes(
      search.trim().toLowerCase()
    )
  );

  // Filter
  const filteredJobs = searchedJobs.filter((job) =>
    status === "All" || job.status === status
  );

  // Sort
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

  const activePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex = (activePage - 1) * pageSize;

  const displayedJobs = sortedJobs.slice(
    startIndex,
    startIndex + pageSize
  );

  function handleSearchChange(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleStatusChange(value: string) {
    setStatus(value);
    setCurrentPage(1);
  }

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
            <h1 className="text-2xl font-bold">
              GigFlow
            </h1>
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

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Jobs Dashboard
            </h2>

            <p className="mt-2 text-slate-500">
              View and manage all your jobs.
            </p>
          </div>

          <button
            onClick={handleAdd}
            disabled={loading || Boolean(error)}
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Plus size={20} />
            Add Job
          </button>

        </div>

        {message && (
          <div
            role="status"
            className="mt-4 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
          >
            <span>{message}</span>

            <button
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {saveError && (
          <div
            role="alert"
            className="mt-4 rounded-lg bg-red-50 p-3 text-red-600"
          >
            {saveError}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div
            role="status"
            className="mt-6 flex flex-col items-center justify-center rounded-xl bg-white p-16"
          >
            <LoaderCircle
              size={36}
              className="animate-spin text-indigo-600"
            />

            <p className="mt-4 text-slate-500">
              Loading jobs...
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div
            role="alert"
            className="mt-6 flex flex-col items-center rounded-xl border border-red-200 bg-white p-12"
          >
            <AlertCircle
              size={36}
              className="text-red-600"
            />

            <h3 className="mt-4 text-lg font-bold">
              Something went wrong
            </h3>

            <p className="mt-2 text-center text-slate-500">
              {error}
            </p>

            <button
              onClick={loadJobs}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Success state */}
        {!loading && !error && (
          <>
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

              <JobsTable
                jobs={displayedJobs}
                onEdit={handleEdit}
                onDelete={(job) => {
                  setMessage("");
                  setSaveError("");
                  setDeletingJob(job);
                }}
              />

              <Pagination
                currentPage={activePage}
                totalPages={totalPages}
                totalJobs={sortedJobs.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
              />

            </section>
          </>
        )}

      </main>

      {showForm && (
        <JobForm
          job={editingJob}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}

      {deletingJob && (
        <DeleteDialog
          job={deletingJob}
          onConfirm={handleDelete}
          onClose={() => setDeletingJob(null)}
        />
      )}

    </div>
  );
}

export default Dashboard;