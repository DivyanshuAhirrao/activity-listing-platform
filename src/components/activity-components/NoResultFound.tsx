import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import NoDataLottie from "../../assets/No-Data.lottie";

const NoResultFound = () => {
  return (
    <DotLottieReact
      src={NoDataLottie}
      autoplay
      loop
      style={{ width: "100%", height: "100%" }}
    />
  );
};

export default NoResultFound;
