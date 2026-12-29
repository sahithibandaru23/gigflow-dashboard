import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

import type { Job } from "../types/job";

interface Props {
  job: Job;
  onConfirm: () => void;
  onClose: () => void;
}

function DeleteDialog({
  job,
  onConfirm,
  onClose
}: Props) {

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="delete-title"
      className="fixed inset-0 m-auto w-[92%] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-black/50"
    >

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertTriangle size={24} />
      </div>

      <h2 id="delete-title" className="text-xl font-bold">
        Delete Job?
      </h2>

      <p className="mt-3 text-slate-600">
        Are you sure you want to delete
        {" "}<strong>{job.title}</strong>?
        This action cannot be undone.
      </p>

      <div className="mt-6 flex justify-end gap-3">

        <button
          autoFocus
          onClick={onClose}
          className="rounded-lg border border-slate-300 px-4 py-2"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Delete Job
        </button>

      </div>

    </dialog>
  );
}

export default DeleteDialog;