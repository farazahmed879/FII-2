"use client";
import CustomImage from "@/Components/CustomImage";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { CONSTANTS } from "@/JSONData";
import styles from "@/styles/style.module.css";
const Methodology = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width < 992;
  const SURVEYDATA = [
    {
      text: "Countries",
      icon: "/icons/chef-man-cap-svgrepo-com.svg",
      value: "47",
    },
    {
      text: "Respondents",
      icon: "/icons/chef-man-cap-svgrepo-com.svg",
      value: "7,437",
    },
    {
      text: "Regions",
      icon: "/icons/chef-man-cap-svgrepo-com.svg",
      value: "5",
    },
    {
      text: "Questions",
      icon: "/icons/chef-man-cap-svgrepo-com.svg",
      value: "40",
    },
  ];

  const DEMOGRAPHICCOVERAGEDATAUPDATED = [

    {
      text: "Africa (1,258)",
      icon: CONSTANTS.AFRICAMAP_GREEN_V2,
    },
    {
      text: "Americas (1,261)",
      icon: CONSTANTS.USAMAP_V2,
    },
    {
      text: "Asia (1,688)",
      icon: CONSTANTS.ASIAMAP_GREEN_V2,
    },
    {
      text: "Europe (1,258)",
      icon: CONSTANTS.EUROPMAP_GREEN_V2,
    },
    {
      text: "MENA (1,261)",
      icon: CONSTANTS.MENAMAP_GREEN_V2,
    }
  ];

  const DEMOGRAPHICCOVERAGEDATA = [
    {
      text: "Saudi Arabia (197)",
      icon: CONSTANTS.KSAMAP,
    },
    {
      text: "United Arab Emirates (210)",
      icon: CONSTANTS.UAEMAP,
    },
    {
      text: "Qatar (170)",
      icon: CONSTANTS.QATARMAP,
    },
    {
      text: "Egypt (212)",
      icon: CONSTANTS.EGYPTMAP,
    },
    {
      text: "Morocco (176)",
      icon: CONSTANTS.MOROCCOMAP,
    },
    {
      text: "Lebanon (100)",
      icon: CONSTANTS.LEBONANMAP,
    },
    {
      text: "Jordan (104)",
      icon: CONSTANTS.JORDONMAP,
    },
    {
      text: "Tunisia (82)",
      icon: CONSTANTS.TUNISIAMAP,
    },
    {
      text: "Algeria (55)",
      icon: CONSTANTS.ALGERIAMAP,
    },
  ];

  const GlossaryData = [
    { row1: "Survey Terminology", row2: "Updated Terminology" },
    {
      row1: "Economic growth and development ",
      row2: "Cost of living and quality of life",
    },
    { row1: "Human resilience", row2: "Healthcare" },
    { row1: "Political and legal stability", row2: "Governance" },
    { row1: "Social and cultural well-being", row2: "Social inclusion" },
    { row1: "Technological progress", row2: "Technology" },
    { row1: "Inflation or rising cost of living", row2: "Cost of living" },
  ];

  return (
    <div
      className="container "
      style={{
        color: "#3C3F36",
        marginTop: width < 992 ? 90 : width < 1200 ? 150 : 120,
      }}
    >
      <div className={isMobile || isTablet ? "" : styles.sectionPadding}>
        <div style={{ fontSize: 42, fontWeight: 500 }} className="text-center">
          Methodology
        </div>
        <div
          className="row mt-5"
          style={{ padding: isMobile || isTablet ? "0" : "0 150px" }}
        >
          <div className="row ">
            <p style={{ fontSize: 18 }}>
              The survey involved respondents from 47 countries covering Africa, Americas, Asia, Europe, and MENA.
            </p>
          </div>
          <div className="row">
            <p style={{ fontSize: 18 }}>

              It encompassed a diverse array of industries, such as professional, scientific, and technology services (including technology, private equity, accounting, and legal firms), accommodation and food services, telecommunication, media, and entertainment, oil and gas, energy, construction and real estate services, transportation and logistics, retail and wholesale, manufacturing, finance, healthcare, education, and agriculture.</p>
          </div>
          <div className="row d-flex justify-content-center mt-2 gap-3">
            {SURVEYDATA.map((e, index) => (
              <div
                key={index}
                className={`card ${styles.shadowedBox} p-2 `}
                style={{ width: "210px", borderRadius: "16px" }}
              >
                <div className="card-body d-flex flex-column gap-3">
                  <h5 className="card-title" style={{ fontSize: "30px", fontWeight: "700" }}>
                    {e.value}
                  </h5>
                  <h4
                    style={{ fontSize: "20px", fontWeight: "400", color: "rgba(101, 107, 93, 1)" }}
                  >
                    {e.text}
                  </h4>
                </div>
              </div>
            ))}
          </div>
          <div className="row mt-3">
            <h4 style={{ fontSize: 18 }}>
              A total of 5,749 respondents participated in the survey, with the following distribution:
            </h4>
          </div>
          <div className="row d-flex justify-content-center mt-2 gap-3">
            {DEMOGRAPHICCOVERAGEDATAUPDATED.map((e, index) => (
              <div
                key={index}
                className={`card ${styles.shadowedBox} p-2 `}
                style={{ width: "210px", borderRadius: "16px" }}
              >
                <div className="card-body d-flex flex-column gap-3 align-items-center">
                  <h5 className="card-title" style={{ fontSize: "30px", fontWeight: "700" }}>
                    <CustomImage src={e.icon} height={155} width={168} />
                  </h5>
                  <h4
                    style={{ fontSize: "18px", fontWeight: "500", color: "rgba(0, 0, 0, 1)" }}
                  >
                    {e.text}
                  </h4>
                </div>
              </div>
            ))}
          </div>
          <div className={isMobile || isTablet ? "" : styles.sectionPadding}>
            <div
              className="row mt-5 mb-5"
            >
              <p style={{ fontSize: 18 }}>
                Respondents represented companies of all sizes, and their profiles were categorized into C-level roles (e.g., CEO, CFO, CMO, COO), senior management roles (e.g., global, regional, country-level directors), other board-level roles, and middle management (capped at approximately 20%).
              </p>
              <p style={{ fontSize: 18 }}>
                The survey consisted of 40 questions, which provided a comprehensive overview of the impact of emerging technologies on the labor market in the region.

              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Methodology;
