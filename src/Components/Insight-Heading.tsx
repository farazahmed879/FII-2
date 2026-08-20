"use client";

import { CONSTANTS } from "@/JSONData";
import InsightSection from "./insight-section/page";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const InsightHeading = ({ regions = [] }) => {
  const { width } = useWindowDimensions();

  return (
    <div
      style={{
        backgroundColor: "#FBFFF6",
      }}
    >
      <div
        style={{
          backgroundImage: `url(${CONSTANTS.INSIGHT_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "400px",
          borderBottomLeftRadius: "30px",
          borderBottomRightRadius: "30px",
          position: "relative",
        }}
        className="d-flex justify-content-center align-items-end"
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "200px",
            background: "linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))",
            borderBottomLeftRadius: "30px",
            borderBottomRightRadius: "30px",
          }}
        ></div>
        <div
          className="text-white mb-5 pb-4"
          style={{
            position: "relative",
            zIndex: 2,
          }}
        >
          <h1
            style={
              width < 450
                ? { fontWeight: 500, fontSize: "2.5rem" }
                : {
                    fontWeight: 500,
                    fontSize: "3rem",
                  }
            }
          >
            Regional Insights
          </h1>
        </div>
      </div>

      {/* Insight Section */}
      <InsightSection regions={regions} />
    </div>
  );
};
export default InsightHeading;
