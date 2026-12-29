import { Pencil, Trash2 } from "lucide-react";
import type { Job } from "../types/job";

interface Props {
  jobs: Job[];
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
}

function JobsTable({
  jobs,
  onEdit,
  onDelete
}: Props) {

  function getStatusColor(status: string) {
    if (status === "Open") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "In Progress") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-green-100 text-green-700";
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">

      <table className="w-full min-w-[750px] text-left text-sm">

        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-4">Job Title</th>
            <th className="p-4">Client</th>
            <th className="p-4">Status</th>
            <th className="p-4">Budget</th>
            <th className="p-4">Due Date</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr
              key={job.id}
              className="border-t border-slate-100 hover:bg-slate-50"
            >

              <td className="p-4 font-medium capitalize">
                {job.title}
              </td>

              <td className="p-4 capitalize">
                {job.client}
              </td>

              <td className="p-4">
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(job.status)}`}
                >
                  {job.status}
                </span>
              </td>

              <td className="p-4">
                ₹{job.budget.toLocaleString("en-IN")}
              </td>

              <td className="p-4">
                {job.dueDate}
              </td>

              <td className="p-4">
                <div className="flex gap-2">

                  <button
                    onClick={() => onEdit(job)}
                    aria-label={`Edit ${job.title}`}
                    title="Edit job"
                    className="rounded-lg bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => onDelete(job)}
                    aria-label={`Delete ${job.title}`}
                    title="Delete job"
                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

      {jobs.length === 0 && (
        <div className="p-10 text-center">
          <h3 className="font-semibold text-slate-700">
            No jobs found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Try changing your filters or adding a new job.
          </p>
        </div>
      )}

    </div>
  );
}

export default JobsTable;