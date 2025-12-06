import { lazy, Suspense } from "react";
import { updateActivityStatus } from "@/redux/activitiesSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { Skeleton } from "@mui/material";
import ActivityRating from "./ActivityRating";
import styles from "./ActivityList.module.css";

const NoDataAnimation = lazy(() => import("./NoResultFound"));

const ActivityList = () => {
  const dispatch = useAppDispatch();
  const activities = useAppSelector(
    (state) => state.activities.filteredActivities
  );

  const handleStatusUpdate = (id: string, status: string) => {
    dispatch(updateActivityStatus({ id, status: status as any }));
  };

  return (
    <div className={styles.listWrapper}>
      {activities.length === 0 && (
        <div className={styles.noResultAnimation}>
          <Suspense
            fallback={
              <Skeleton variant="rectangular" width={210} height={118} />
            }
          >
            <NoDataAnimation />
          </Suspense>
        </div>
      )}

      {activities.map((activity) => (
        <div key={activity.id} className={styles.card}>
          <div className={styles.header}>
            <span className={styles.type}>{activity.type}</span>
            <span className={styles.program}>{activity.program}</span>
          </div>

          <h3 className={styles.title}>{activity.title}</h3>
          <p className={styles.description}>{activity.description}</p>

          <div className={styles.meta}>
            <p>Module: {activity.module}</p>
            {activity.dueDate && <p>Due: {activity.dueDate}</p>}
          </div>

          <div className={styles.actions}>
            {activity.status === "not-started" && (
              <button
                onClick={() => handleStatusUpdate(activity.id, "in-progress")}
              >
                Start
              </button>
            )}

            {activity.status === "in-progress" && (
              <button
                onClick={() => handleStatusUpdate(activity.id, "completed")}
              >
                Continue
              </button>
            )}

            {activity.status === "completed" && (
              <button className={styles.reviewBtn}>Review</button>
            )}

            <ActivityRating rating={activity.rating ?? 4} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;
