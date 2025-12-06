// Activity Status Types
export type ActivityStatus =
  | "not-started"
  | "in-progress"
  | "completed"
  | "overdue";

// Activity Type Enums
export type ActivityType =
  | "online-class"
  | "assignment"
  | "quiz"
  | "discussion";

// Base Activity Interface
export interface BaseActivity {
  id: string;
  title: string;
  description: string;
  program: string;
  module: string;
  status: ActivityStatus;
  dueDate?: string;
  createdAt: string;
  estimatedDuration: number; // in minutes
  points?: number;
  rating?: number;
}

// Online Class Specific
export interface OnlineClass extends BaseActivity {
  type: "online-class";
  instructor: string;
  meetingLink: string;
  scheduledAt: string;
  recordingAvailable?: boolean;
}

// Assignment Specific
export interface Assignment extends BaseActivity {
  type: "assignment";
  submissionType: "file" | "text" | "link";
  maxScore: number;
  attemptsAllowed: number;
  attemptsUsed: number;
}

// Quiz Specific
export interface Quiz extends BaseActivity {
  type: "quiz";
  questionCount: number;
  maxScore: number;
  attemptsAllowed: number;
  attemptsUsed: number;
  timeLimit: number; // in minutes
}

// Discussion Specific
export interface Discussion extends BaseActivity {
  type: "discussion";
  topic: string;
  participantsCount: number;
  postsRequired: number;
  postsSubmitted: number;
}

// Union Type for all activities
export type Activity = OnlineClass | Assignment | Quiz | Discussion;

// Filter Types
export interface ActivityFilters {
  type: ActivityType | "all";
  status: ActivityStatus | "all";
  program: string | "all";
  searchQuery: string;
  sortBy: "dueDate" | "createdAt" | "title";
  sortOrder: "asc" | "desc";
}

// Redux State
export interface ActivitiesState {
  isLightTheme: boolean;
  activities: Activity[];
  filteredActivities: Activity[];
  filters: ActivityFilters;
  loading: boolean;
  error: string | null;
}

// Theme Type
export type Theme = "light" | "dark";
