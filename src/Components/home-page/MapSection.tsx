"use client";

import { useState } from "react";
import HighChartMarkerMap from "./HighChartMarkerMap";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import MapCardSection from "./MapCardSection";
import { CONSTANTS, defaultDownloadValue, REPORTS } from "@/JSONData";
import { Report } from "@/types";
import DownloadDropdown from "../DownloadDropdown";

export default function MapSection({ data }: { data: any }) {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const items: Report[] = REPORTS;

  const [selectedQuestion, setSelectedQuestion] = useState<number>(0);

  const selectedData = Object.keys(data).length
    ? data[Object.keys(data)[selectedQuestion]]
    : {};
  const mapType = Object.keys(data)[selectedQuestion];

  const Indicator = () => {
    return (
      <div
        className={`d-flex justify-content-end ${
          width >= 768 ? "mt-4" : "mt-2"
        }`}
      >
        <div style={{ width: width >= 768 ? "200px" : "110px" }}>
          <div className="progress" style={{ height: "10px" }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: "20%", backgroundColor: CONSTANTS.GREEN }}
            ></div>
            <div
              className="progress-bar"
              role="progressbar"
              style={{
                width: "20%",
                backgroundColor: CONSTANTS.LIGHTGREEN,
              }}
            ></div>
            <div
              className="progress-bar"
              role="progressbar"
              style={{
                width: "20%",
                backgroundColor: CONSTANTS.YELLOW,
              }}
            ></div>
            <div
              className="progress-bar"
              role="progressbar"
              style={{
                width: "20%",
                backgroundColor: CONSTANTS.ORANGE,
              }}
            ></div>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: "20%", backgroundColor: CONSTANTS.RED }}
            ></div>
          </div>
          <div className={`d-flex justify-content-between mt-2`}>
            {mapType === "Youth" ? (
              <>
                <p
                  className={`small`}
                  style={{
                    color: "#3C3F36",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    fontSize: isMobile ? 8 : 12,
                  }}
                >
                  Ready
                </p>
                <p
                  className={`small`}
                  style={{
                    color: "#3C3F36",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    fontSize: isMobile ? 8 : 12,
                  }}
                >
                  Not Ready
                </p>
              </>
            ) : (
              <>
                <p
                  className={`small`}
                  style={{
                    color: "#3C3F36",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    fontSize: isMobile ? 8 : 12,
                  }}
                >
                  High
                </p>
                <p
                  className={`small`}
                  style={{
                    color: "#3C3F36",
                    fontWeight: 600,
                    fontFamily: "var(--font-inter)",
                    fontSize: isMobile ? 8 : 12,
                  }}
                >
                  Low
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  const MobileFutureOFwork = () => {
    return (
      <>
        <div className="row">
          <div className="col-8">
            {/* {!isMobile ? (
              <h2 style={{ color: "#3C3F36" }}>
                Global Future of Work Compass
              </h2>
            ) : (
              <h3 style={{ color: "#3C3F36" }}>
                Global Future of Work Compass
              </h3>
            )} */}
            {width < 355 ? (
              <>
                <h4 style={{ color: "#3C3F36" }}>
                  What is the Global Future of Work Navigator?
                </h4>
                {/* <h6 style={{ color: "#3C3F36" }}>MENA (Phase 1)</h6> */}
              </>
            ) : (
              <>
                {" "}
                <h3 style={{ color: "#3C3F36" }}>
                  What is the Global Future of Work Navigator?
                </h3>
                {/* <h5 style={{ color: "#3C3F36" }}>MENA (Phase 1)</h5> */}
              </>
            )}
          </div>
          <div className="col-4"></div>
        </div>
        <div className="row">
          <div className="col-12">
            <p
              className="mb-2"
              style={{
                fontFamily: "var(--font-inter)",
                color: "#656B5D",
                fontSize: width < 255 ? 10 : isMobile ? "small" : "medium",
              }}
            >
              As demographics shift, cities swell, and automation/AI accelerate,
              companies face a new productivity and labor reality; the Global
              Future of Work maps the risks and opportunities through regional
              surveys across the Africa, Americas, Asia, Europe and MENA and of
              6,000+ leaders and executives spanning healthcare, education,
              agriculture, tech, legal, and more.
            </p>
          </div>
          <DownloadDropdown
            options={items}
            onSelect={(e: any) => console.info("e", e)}
            placeholder="Select an option"
            value={defaultDownloadValue?.value}
          />
          {/* <div className={width < 371 ? "col-md-12" : "col-6"}>
            <Link
              href="/Global_Future_of_Work.pdf"
              target="_blank"
              download={`Global Future of Work Report`}
              className="btn btn-dark rounded-pill px-3 py-2 p-5"
              style={{
                fontWeight: 500,
                fontSize: 12,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.8 9L9 12.2M9 12.2L12.2 9M9 12.2V5.8M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                  stroke="#FFFFFF"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="ms-1"> Download Report</span>
            </Link>
          </div> */}
        </div>
      </>
    );
  };

  return (
    <div style={{ marginTop: width < 1094 ? 110 : 140, paddingTop: 10 }}>
      <div className={`container ${width >= 768 ? "pb-3" : "pb-2"}`}>
        {isMobile ? (
          <MobileFutureOFwork />
        ) : (
          <div className="row">
            <div className="col-9">
              <h2 style={{ color: "#3C3F36" }}>
                What is the Global Future of Work Navigator?
              </h2>
              <p
                className="mt-4 mb-2"
                style={{
                  fontFamily: "var(--font-inter)",
                  color: "#656B5D",
                  fontSize: isMobile ? "small" : "medium",
                }}
              >
                As demographics shift, cities swell, and automation/AI
                accelerate, companies face a new productivity and labor
                reality; the Global Future of Work maps the risks and
                opportunities through regional surveys across the Africa,
                Americas, Asia, Europe and MENA of 6,000+ leaders and
                executives spanning healthcare, education, agriculture, tech,
                legal, and more.
              </p>
              <DownloadDropdown
                options={items}
                onSelect={(e: any) => console.info("e", e)}
                placeholder="Select an option"
                value={defaultDownloadValue?.value}
              />
            </div>
            <div className="col-3"></div>
          </div>
        )}
      </div>

      {/* <HighChartMarkerMap answers={dummyAnswers} mapType={mapType} /> */}
      <HighChartMarkerMap answers={selectedData.Answers} mapType={mapType} />

      <div className="mt-4 mb-4" style={{ width: "100%" }}>
        <MapCardSection
          isMobile={isMobile}
          data={data}
          selectedQuestion={selectedQuestion}
          handleChange={(e: number) => setSelectedQuestion(e)}
          width={width}
        />
      </div>
    </div>
  );
}
