import type { Job } from "../types/job";

interface Props {
  jobs: Job[];
}

function JobsTable({ jobs }: Props) {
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

      <table className="w-full min-w-[650px] text-left text-sm">

        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-4">Job Title</th>
            <th className="p-4">Client</th>
            <th className="p-4">Status</th>
            <th className="p-4">Budget</th>
            <th className="p-4">Due Date</th>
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
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(job.status)}`}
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
            </tr>
          ))}
        </tbody>

      </table>

      {jobs.length === 0 && (
        <p className="p-10 text-center text-slate-500">
          No jobs found.
        </p>
      )}

    </div>
  );
}

export default JobsTable;