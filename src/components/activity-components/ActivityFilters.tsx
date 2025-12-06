import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setTypeFilter,
  setStatusFilter,
  setProgramFilter,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  resetFilters,
} from "../../redux/activitiesSlice";
import styles from "./ActivityFilter.module.css";

const ActivityFilters = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.activities.filters);

  return (
    <div className={styles.filtersContainer}>
      <input
        type="text"
        placeholder="Search activities..."
        value={filters.searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        className={styles.searchBox}
      />

      <select
        value={filters.type}
        onChange={(e) => dispatch(setTypeFilter(e.target.value as any))}
      >
        <option value="all">All Types</option>
        <option value="online-class">Online Class</option>
        <option value="assignment">Assignment</option>
        <option value="quiz">Quiz</option>
        <option value="discussion">Discussion</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) => dispatch(setStatusFilter(e.target.value as any))}
      >
        <option value="all">All Status</option>
        <option value="not-started">Not Started</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={filters.program}
        onChange={(e) => dispatch(setProgramFilter(e.target.value as any))}
      >
        <option value="all">All Programs</option>
        <option value="AI">AI</option>
        <option value="ML">ML</option>
        <option value="Cloud">Cloud</option>
      </select>

      <select
        value={filters.sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value as any))}
      >
        <option value="dueDate">Sort by Due Date</option>
        <option value="createdAt">Sort by Created</option>
        <option value="title">Sort by Title</option>
      </select>

      <select
        value={filters.sortOrder}
        onChange={(e) => dispatch(setSortOrder(e.target.value as any))}
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      <button
        className={styles.resetBtn}
        onClick={() => dispatch(resetFilters())}
      >
        Reset
      </button>
    </div>
  );
};

export default ActivityFilters;
