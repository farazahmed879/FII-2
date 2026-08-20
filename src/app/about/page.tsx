"use client";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import styles from "@/styles/style.module.css";

const About = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width < 992;
  return (
    <div
      className="container  d-flex align-items-center"
      style={{
        color: "#3C3F36",
        minHeight: isMobile
          ? "calc(100vh - (442px + 0rem) )"
          : "calc(100vh - (462px + 0rem) )",
        marginTop: width < 992 ? 120 : width < 1200 ? 150 : 120,
        marginBottom: width < 1200 ? 20 : 0,
      }}
    >
      <div className={isMobile || width < 1200 ? "" : styles.sectionPadding}>
        {/* <div
          style={{ fontSize: isMobile ? "30px" : "56px" }}
          className="text-center"
        >
          FII Future of Work - 2024
        </div> */}
        <div
          className="row "
          style={{
            fontSize: "18px",
            padding: isMobile || width < 1200 ? "0" : "0 150px",
          }}
        >
          <div className="mt-5">
            The Navigator is based on a dedicated survey, covering parts of
            Africa, Americas, Asia, Europe, and MENA, assessing the technological
            readiness of each region. It mainly examines the perception when
            embracing new technologies and evaluates workforce preparedness,
            identifying key skill gaps in the region.
          </div>

          <h3
            className="mt-5"
            style={{
              fontSize: "24px",
              color: "rgba(60, 63, 54, 1)",
              fontWeight: "600",
            }}
          >
            Global Future of Work reports
          </h3>

          <div className="mt-2">
            A series of reports were produced to tackle the global megatrends,
            especially technological advancements, bringing risks and
            opportunities of automation in businesses across the globe
          </div>

          <h3
            className="mt-5"
            style={{
              fontSize: "24px",
              color: "rgba(60, 63, 54, 1)",
              fontWeight: "600",
            }}
          >
            Global Future of Work Navigator
          </h3>

          <div className="mt-2">
            An interactive web tool allows the interested stakeholders to
            explore the data of Global Future of Work survey and insights.
            Navigator can be accessed at:{" "}
            <a
              href="https://www.Futureofworknavigator.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "underline",
                color: "#000",
              }}
              onMouseEnter={(e: any) => (e.target.style.color = "#0000ff")}
              onMouseLeave={(e: any) => (e.target.style.color = "#000")}
            >
              www.Futureofworknavigator.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
