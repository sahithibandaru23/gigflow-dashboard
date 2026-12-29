import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

import type { Job } from "../types/job";
import { validateJob } from "../utils/validation";

interface Props {
  job: Job | null;
  onSave: (job: Job) => void;
  onClose: () => void;
}

function JobForm({ job, onSave, onClose }: Props) {
  const [title, setTitle] = useState(job?.title || "");
  const [client, setClient] = useState(job?.client || "");

  const [status, setStatus] = useState<Job["status"]>(
    job?.status || "Open"
  );

  const [budget, setBudget] = useState(
    job ? String(job.budget) : ""
  );

  const [dueDate, setDueDate] = useState(job?.dueDate || "");
  const [error, setError] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationError = validateJob(
      title,
      client,
      budget,
      dueDate
    );

    if (validationError) {
      setError(validationError);
      return;
    }

    const savedJob: Job = {
      id: job ? job.id : crypto.randomUUID(),
      title: title.trim(),
      client: client.trim(),
      status: status,
      budget: Number(budget),
      dueDate: dueDate
    };

    onSave(savedJob);
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="job-form-title"
      className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
    >
      <div className="mb-5 flex items-center justify-between">

        <h2 id="job-form-title" className="text-xl font-bold">
          {job ? "Edit Job" : "Add New Job"}
        </h2>

        <button
          type="button"
          aria-label="Close form"
          onClick={onClose}
          className="rounded p-2 hover:bg-slate-100"
        >
          <X size={22} />
        </button>

      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >

        <div>
          <label htmlFor="title" className="font-medium">
            Job Title
          </label>

          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter job title"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="client" className="font-medium">
            Client Name
          </label>

          <input
            id="client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Enter client name"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="status" className="font-medium">
            Status
          </label>

          <select
            id="status"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as Job["status"])
            }
            className={inputClass}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="font-medium">
            Budget (₹)
          </label>

          <input
            id="budget"
            type="number"
            min="1"
            step="0.01"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Enter budget"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="dueDate" className="font-medium">
            Due Date
          </label>

          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-3">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-5 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
          >
            {job ? "Save Changes" : "Add Job"}
          </button>

        </div>

      </form>
    </dialog>
  );
}

export default JobForm;