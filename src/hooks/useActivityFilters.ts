import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import {
  setTypeFilter,
  setStatusFilter,
  setProgramFilter,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  resetFilters,
} from "../redux/activitiesSlice";
import type { ActivityFilters } from "../types/index";

export const useActivityFilters = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state: any) => state.activities.filters);
  const filteredActivities = useAppSelector(
    (state: any) => state.activities.filteredActivities
  );

  const updateTypeFilter = useCallback(
    (type: ActivityFilters["type"]) => {
      dispatch(setTypeFilter(type));
    },
    [dispatch]
  );

  const updateStatusFilter = useCallback(
    (status: ActivityFilters["status"]) => {
      dispatch(setStatusFilter(status));
    },
    [dispatch]
  );

  const updateProgramFilter = useCallback(
    (program: ActivityFilters["program"]) => {
      dispatch(setProgramFilter(program));
    },
    [dispatch]
  );

  const updateSearchQuery = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const updateSortBy = useCallback(
    (sortBy: ActivityFilters["sortBy"]) => {
      dispatch(setSortBy(sortBy));
    },
    [dispatch]
  );

  const updateSortOrder = useCallback(
    (sortOrder: ActivityFilters["sortOrder"]) => {
      dispatch(setSortOrder(sortOrder));
    },
    [dispatch]
  );

  const clearFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return {
    filters,
    filteredActivities,
    updateTypeFilter,
    updateStatusFilter,
    updateProgramFilter,
    updateSearchQuery,
    updateSortBy,
    updateSortOrder,
    clearFilters,
  };
};
