import {
  Briefcase,
  FolderOpen,
  Clock,
  CheckCircle
} from "lucide-react";

import type { Job } from "../types/job";

interface Props {
  jobs: Job[];
}

function SummaryCards({ jobs }: Props) {
  const total = jobs.length;

  const open = jobs.filter(
    (job) => job.status === "Open"
  ).length;

  const inProgress = jobs.filter(
    (job) => job.status === "In Progress"
  ).length;

  const completed = jobs.filter(
    (job) => job.status === "Completed"
  ).length;

  const cards = [
    {
      title: "Total Jobs",
      count: total,
      icon: Briefcase,
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      title: "Open Jobs",
      count: open,
      icon: FolderOpen,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "In Progress",
      count: inProgress,
      icon: Clock,
      color: "bg-amber-100 text-amber-600"
    },
    {
      title: "Completed",
      count: completed,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {card.title}
            </p>

            <div className={`rounded-lg p-3 ${card.color}`}>
              <card.icon size={22} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {card.count}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;