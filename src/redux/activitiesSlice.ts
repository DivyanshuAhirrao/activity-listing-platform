import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type {
  Activity,
  ActivityFilters,
  ActivitiesState,
} from "../types/index";
import mockActivitiesData from "@data/sample.json";

const initialFilters: ActivityFilters = {
  type: "all",
  status: "all",
  program: "all",
  searchQuery: "",
  sortBy: "dueDate",
  sortOrder: "asc",
};

const initialState: ActivitiesState = {
  isLightTheme: true,
  activities: mockActivitiesData as Activity[],
  filteredActivities: mockActivitiesData as Activity[],
  filters: initialFilters,
  loading: false,
  error: null,
};

// Helper function to apply filters
const applyFilters = (
  activities: Activity[],
  filters: ActivityFilters
): Activity[] => {
  let result = [...activities];

  // Filter by type
  if (filters.type !== "all") {
    result = result.filter((activity) => activity.type === filters.type);
  }

  // Filter by status
  if (filters.status !== "all") {
    result = result.filter((activity) => activity.status === filters.status);
  }

  // Filter by program
  if (filters.program !== "all") {
    result = result.filter((activity) => activity.program === filters.program);
  }

  // Filter by search query
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase();
    result = result.filter(
      (activity) =>
        activity.title.toLowerCase().includes(query) ||
        activity.description.toLowerCase().includes(query) ||
        activity.module.toLowerCase().includes(query)
    );
  }

  // Sort results
  result.sort((a, b) => {
    let compareValue = 0;

    switch (filters.sortBy) {
      case "dueDate":
        { const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
        compareValue = aDate - bDate;
        break; }
      case "createdAt":
        compareValue =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case "title":
        compareValue = a.title.localeCompare(b.title);
        break;
    }

    return filters.sortOrder === "asc" ? compareValue : -compareValue;
  });

  return result;
};

const activitiesSlice = createSlice({
  name: "activities",
  initialState,
  reducers: {
    setIsLightTheme: (state, action: PayloadAction<boolean>) => {
      state.isLightTheme = action.payload;
    },
    setTypeFilter: (state, action: PayloadAction<ActivityFilters["type"]>) => {
      state.filters.type = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    setStatusFilter: (
      state,
      action: PayloadAction<ActivityFilters["status"]>
    ) => {
      state.filters.status = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    setProgramFilter: (
      state,
      action: PayloadAction<ActivityFilters["program"]>
    ) => {
      state.filters.program = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    setSortBy: (state, action: PayloadAction<ActivityFilters["sortBy"]>) => {
      state.filters.sortBy = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    setSortOrder: (
      state,
      action: PayloadAction<ActivityFilters["sortOrder"]>
    ) => {
      state.filters.sortOrder = action.payload;
      state.filteredActivities = applyFilters(state.activities, state.filters);
    },
    resetFilters: (state) => {
      state.filters = initialFilters;
      state.filteredActivities = state.activities;
    },
    updateActivityStatus: (
      state,
      action: PayloadAction<{ id: string; status: Activity["status"] }>
    ) => {
      const activity = state.activities.find((a) => a.id === action.payload.id);
      if (activity) {
        activity.status = action.payload.status;
        state.filteredActivities = applyFilters(
          state.activities,
          state.filters
        );
      }
    },
  },
});

export const {
  setIsLightTheme,
  setTypeFilter,
  setStatusFilter,
  setProgramFilter,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  resetFilters,
  updateActivityStatus,
} = activitiesSlice.actions;

export default activitiesSlice.reducer;
