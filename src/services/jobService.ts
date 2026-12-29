import initialJobs from "../data/jobs.json";
import type { Job } from "../types/job";

const STORAGE_KEY = "gigflow-jobs";

export async function getJobs(): Promise<Job[]> {
  const savedJobs = localStorage.getItem(STORAGE_KEY);

  if (savedJobs !== null) {
    const parsedJobs = JSON.parse(savedJobs);

    if (!Array.isArray(parsedJobs)) {
      throw new Error("Invalid saved job data.");
    }

    return parsedJobs as Job[];
  }

  return initialJobs as Job[];
}

export function saveJobs(jobs: Job[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(jobs)
  );
}