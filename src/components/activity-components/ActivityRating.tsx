import { RATING_LABELS } from "@/utils/constants";
import { Box, Rating } from "@mui/material";
import { useState } from "react";
import styles from "./ActivityList.module.css";

const ActivityRating = ({ rating }: { rating: number }) => {
  const [value, setValue] = useState<number | null>(rating);
  const [hover, setHover] = useState(-1);
  function getLabelText(value: number) {
    return `${value} Star${value !== 1 ? "s" : ""}, ${RATING_LABELS[value]}`;
  }

  return (
    <Box sx={{ width: 200, display: "flex", alignItems: "center" }}>
      <Rating
        name="hover-feedback"
        value={value}
        getLabelText={getLabelText}
        onChange={(_, newValue) => {
          setValue(newValue);
        }}
        onChangeActive={(_, newHover) => {
          setHover(newHover);
        }}
        className={styles.ratingContainer}
      />
      {value !== null && (
        <Box sx={{ ml: 2 }}>{RATING_LABELS[hover !== -1 ? hover : value]}</Box>
      )}
    </Box>
  );
};

export default ActivityRating;
