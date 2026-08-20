"use client";
import CustomImage from "./CustomImage";
import { CONSTANTS } from "@/JSONData";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import Link from "next/link";

export default function Footer() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const DesktopFooter = ({ width = 0 }: { width: number }) => {
    return (
      <div className={width < 1200 ? "container-fluid" : "container"}>
        <div
          className={`col-md-12`}
        >
          <div className={`row text-white ${isMobile ? "mt-4" : "mt-5"}`}>
            <div className="col-md-6 col-sm-12">
              <div className="d-flex flex-column">
                <p style={{ color: "#C7CDBF" }}>Powered by</p>
                <CustomImage
                  src={CONSTANTS.FIINSTITUTELOGO}
                  height={isMobile ? 32 : width < 1050 ? 50 : 60}
                  width={isMobile ? 167.75 : width < 1050 ? 250 : 314.52}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div
            className={`row mt-4 align-items-start ${
              isMobile ? "gap-2" : ""
            } mb-4`}
          >
            <div
              className={`${
                width < 992
                  ? "col-sm-12 mt-2"
                  : width < 1050
                  ? "col-md-4"
                  : width < 1211
                  ? "col-md-5"
                  : "col-md-6"
              } col-sm-12`}
            >
              <div
                style={{
                  color: "#C7CDBF",
                  fontSize: isMobile ? "small" : "medium",
                }}
              >
                FII Institute is a new global non-profit foundation with an
                investment arm and one agenda: Impact on Humanity
              </div>
            </div>
            <div
              className={`${
                width < 992
                  ? "col-sm-12 mt-2"
                  : width < 1050
                  ? "col-md-8"
                  : width < 1211
                  ? "col-md-7"
                  : "col-md-6"
              } col-sm-12  ${width > 991 ? "d-flex justify-content-end" : ""}`}
            >
              <div
                className={`${
                  !isMobile ? "d-flex  gap-3" : "d-flex flex-column gap-2"
                } text-white`}
                style={{
                  fontSize: isMobile ? "small" : "medium",
                }}
              >
                <div className="">
                  <Link href="https://fii-institute.org/about/" target="_blank">
                    <div>About FII Institute</div>
                    {/* <div>Institute</div> */}
                  </Link>
                </div>

                <div className="">
                  <Link
                    href="https://fii-institute.org/contact/"
                    target="_blank"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="">
                  <Link href="https://fii-institute.org/terms/" target="_blank">
                    Privacy Policy
                  </Link>
                </div>
                <div className="">
                  <Link
                    href="https://fii-institute.org/privacy-policy/"
                    target="_blank"
                  >
                    <div>Secure Usage Policy</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const MobileFooter = ({ width = 0 }: { width: number }) => {
    return (
      <div className={"container"}>
        <div className={`col-md-12`}>
          <div className={`row text-white ${isMobile ? "mt-4" : "mt-5"}`}>
            <div className="col-md-6 col-sm-12">
              <div className="d-flex flex-column">
                <p style={{ color: "#C7CDBF" }}>Powered by</p>
                <CustomImage
                  src={CONSTANTS.FIINSTITUTELOGO}
                  height={isMobile ? 32 : width < 1050 ? 50 : 60}
                  width={isMobile ? 167.75 : width < 1050 ? 250 : 314.52}
                  alt=""
                />
              </div>
            </div>
          </div>
          <div
            className={`row mt-4 align-items-start ${
              isMobile ? "gap-2" : ""
            } mb-4`}
          >
            <div
              className={`${
                width < 992
                  ? "col-sm-12 mt-2"
                  : width < 1050
                  ? "col-md-4"
                  : width < 1211
                  ? "col-md-5"
                  : "col-md-6"
              } col-sm-12`}
            >
              <div
                style={{
                  color: "#C7CDBF",
                  fontSize: isMobile ? "small" : "medium",
                }}
              >
                FII Institute is a new global non-profit foundation with an
                investment arm and one agenda: Impact on Humanity
              </div>
            </div>
            <div
              className={`${
                width < 992
                  ? "col-sm-12 mt-2"
                  : width < 1050
                  ? "col-md-8"
                  : width < 1211
                  ? "col-md-7"
                  : "col-md-6"
              } col-sm-12  ${width > 991 ? "d-flex justify-content-end" : ""}`}
            >
              <div
                className={`${
                  !isMobile ? "d-flex  gap-3" : "d-flex flex-column gap-2"
                } text-white`}
                style={{
                  fontSize: isMobile ? "small" : "medium",
                }}
              >
                <div className="">
                  <Link href="https://fii-institute.org/about/" target="_blank">
                    <div>About FII Institute</div>
                    {/* <div>Institute</div> */}
                  </Link>
                </div>

                <div className="">
                  <Link
                    href="https://fii-institute.org/contact/"
                    target="_blank"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="">
                  <Link href="https://fii-institute.org/terms/" target="_blank">
                    Privacy Policy
                  </Link>
                </div>
                <div className="">
                  <Link
                    href="https://fii-institute.org/privacy-policy/"
                    target="_blank"
                  >
                    <div>Secure Usage Policy</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <footer>
      {width && width < 992 ? (
        <MobileFooter width={width} />
      ) : (
        <DesktopFooter width={width} />
      )}
    </footer>
  );
}
