import type { ActivityType, ActivityStatus } from "../types/index";

export const ACTIVITY_TYPE_OPTIONS: {
  value: ActivityType | "all";
  label: string;
}[] = [
  { value: "all", label: "All Types" },
  { value: "online-class", label: "Online Classes" },
  { value: "assignment", label: "Assignments" },
  { value: "quiz", label: "Quizzes" },
  { value: "discussion", label: "Discussions" },
];

export const ACTIVITY_STATUS_OPTIONS: {
  value: ActivityStatus | "all";
  label: string;
}[] = [
  { value: "all", label: "All Status" },
  { value: "not-started", label: "Not Started" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "overdue", label: "Overdue" },
];

export const PROGRAM_OPTIONS = [
  { value: "all", label: "All Programs" },
  { value: "AI", label: "AI" },
  { value: "Machine Learning", label: "Machine Learning" },
  { value: "Cloud Computing", label: "Cloud Computing" },
];

export const SORT_OPTIONS = [
  { value: "dueDate", label: "Due Date" },
  { value: "createdAt", label: "Created Date" },
  { value: "title", label: "Title" },
];

export const RATING_LABELS: { [index: string]: string } = {
  1: "Useless",
  2: "Poor",
  3: "Ok",
  4: "Good",
  5: "Excellent",
};
