import type { Activity, ActivityType, ActivityStatus } from "../types/index";

export const getActivityTypeLabel = (type: ActivityType): string => {
  const labels: Record<ActivityType, string> = {
    "online-class": "Online Class",
    assignment: "Assignment",
    quiz: "Quiz",
    discussion: "Discussion",
  };
  return labels[type];
};

export const getActivityTypeColor = (type: ActivityType): string => {
  const colors: Record<ActivityType, string> = {
    "online-class": "#3b82f6", // blue
    assignment: "#8b5cf6", // purple
    quiz: "#f59e0b", // amber
    discussion: "#10b981", // emerald
  };
  return colors[type];
};

export const getStatusLabel = (status: ActivityStatus): string => {
  const labels: Record<ActivityStatus, string> = {
    "not-started": "Not Started",
    "in-progress": "In Progress",
    completed: "Completed",
    overdue: "Overdue",
  };
  return labels[status];
};

export const getStatusColor = (status: ActivityStatus): string => {
  const colors: Record<ActivityStatus, string> = {
    "not-started": "#6b7280", // gray
    "in-progress": "#3b82f6", // blue
    completed: "#10b981", // green
    overdue: "#ef4444", // red
  };
  return colors[status];
};

export const getActionButtonText = (activity: Activity): string => {
  switch (activity.status) {
    case "not-started":
      return activity.type === "online-class" ? "Join Class" : "Start";
    case "in-progress":
      return "Continue";
    case "completed":
      return "Review";
    case "overdue":
      return "Submit Now";
    default:
      return "View";
  }
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

export const getActivityProgress = (activity: Activity): number | null => {
  switch (activity.type) {
    case "assignment":
    case "quiz":
      if (activity.status === "completed") return 100;
      if (activity.status === "in-progress") return 50;
      return 0;
    case "discussion":
      return (activity.postsSubmitted / activity.postsRequired) * 100;
    default:
      return null;
  }
};
