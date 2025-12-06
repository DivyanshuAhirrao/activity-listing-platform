import {
  formatDistanceToNow,
  format,
  isPast,
  isToday,
  isTomorrow,
} from "date-fns";

export const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);

  if (isToday(date)) {
    return `Today at ${format(date, "h:mm a")}`;
  }

  if (isTomorrow(date)) {
    return `Tomorrow at ${format(date, "h:mm a")}`;
  }

  if (isPast(date)) {
    return `${formatDistanceToNow(date, { addSuffix: true })}`;
  }

  return `in ${formatDistanceToNow(date)}`;
};

export const formatDueDate = (dateString: string): string => {
  return format(new Date(dateString), "MMM dd, yyyy");
};

export const isOverdue = (dateString?: string): boolean => {
  if (!dateString) return false;
  return isPast(new Date(dateString));
};

export const getDaysUntilDue = (dateString: string): number => {
  const now = new Date();
  const due = new Date(dateString);
  const diffTime = due.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};
