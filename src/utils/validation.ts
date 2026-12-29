export function validateJob(
  title: string,
  client: string,
  budget: string,
  dueDate: string
) {
  if (!title.trim()) {
    return "Please enter a job title.";
  }

  if (!client.trim()) {
    return "Please enter a client name.";
  }

  if (
    !budget.trim() ||
    !Number.isFinite(Number(budget)) ||
    Number(budget) <= 0
  ) {
    return "Please enter a valid budget greater than zero.";
  }

  if (!dueDate) {
    return "Please select a due date.";
  }

  return "";
}