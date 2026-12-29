import { Search } from "lucide-react";

interface Props {
  search: string;
  status: string;
  sortBy: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

function JobFilters({
  search,
  status,
  sortBy,
  onSearchChange,
  onStatusChange,
  onSortChange
}: Props) {

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row">

      <div className="relative flex-1">
        <Search
          size={20}
          className="absolute left-3 top-3 text-slate-400"
        />

        <input
          id="job-search"
          name="search"
          type="search"
          aria-label="Search jobs"
          placeholder="Search by title or client..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <select
        id="job-status"
        name="status"
        aria-label="Filter by status"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white p-2.5"
      >
        <option value="All">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        id="job-sort"
        name="sortBy"
        aria-label="Sort jobs"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white p-2.5"
      >
        <option value="default">Sort By</option>
        <option value="budget-asc">Budget: Low to High</option>
        <option value="budget-desc">Budget: High to Low</option>
        <option value="date-asc">Due Date: Earliest</option>
        <option value="date-desc">Due Date: Latest</option>
      </select>

      <button
        onClick={() => {
          onSearchChange("");
          onStatusChange("All");
          onSortChange("default");
        }}
        className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
      >
        Clear Filters
      </button>

    </div>
  );
}

export default JobFilters;