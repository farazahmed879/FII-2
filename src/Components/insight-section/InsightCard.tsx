"use client";
import { InsightTypes } from "@/types";
import PieChartIcon from "../PieChartIcon";
import Link from "next/link";
import CustomImage from "../CustomImage";
import { CONSTANTS } from "@/JSONData";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const InsightCard = ({
  percentages = [],
  title = "",
  icon = "",
  value = "",
  description = "",
  region = "",
}: {
  percentages: InsightTypes[];
  title: string;
  icon: any;
  value?: string;
  description?: string;
  region?: string;
}) => {
  const { width } = useWindowDimensions();
  const isTablet = width < 1400;
  const isMobile = width < 1200;
  const Card = (percentage = "0%", text = "", index = 0) => {
    return (
      <div
        className="list-group-item"
        key={index}
        style={{
          borderBottomLeftRadius:
            index == 2 && value == "S2" ? "40px" : index == 2 ? "16px" : 0,
          borderBottomRightRadius:
            index == 2 && value == "S5" ? "40px" : index == 2 ? "16px" : 0,
          height: isTablet && !isMobile ? 300 : 272,
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <PieChartIcon
            value={parseInt(percentage.replace(/\D/g, ""))}
            size={80}
          />
          <h2>{percentage}</h2>
        </div>
        <p className="text-center mt-4">{text}</p>
      </div>
    );
  };

  return (
    <Link href={`/compass-navigation/theme/${value}/${region}`}>
      <div className="card insight-card">
        <div
          className="card-header"
          style={{ height: isTablet && !isMobile ? 280 : 260 }}
        >
          <div className="mb-3">{icon}</div>
          <p className="d-flex align-items-center mb-3">
            <span style={{ fontSize: "20px", color: "black" }}>{title}</span>
            <span className="ms-2">
              <CustomImage height={8} width={8} src={CONSTANTS.ARROWICON} />
            </span>
          </p>
          <div >{description}</div>
        </div>
        <div className="card-body">
          <div className="list-group">
            {percentages.map((e: InsightTypes, index: number) =>
              Card(e.value, e.text, index)
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};
export default InsightCard;
