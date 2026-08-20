"use client";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import styles from "@/styles/style.module.css";
const FutureOfWork = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  return (
    <div className="container mt-5" style={{ color: "#3C3F36" }}>
      <div className={isMobile ? "" : styles.sectionPadding}>
        <div
          style={{ fontSize: isMobile ? "30px" : "56px" }}
          className="text-center"
        >
          FII Future of Work - 2024
        </div>
        <div
          className="row mt-5"
          style={{
            fontSize: isMobile ? "14px" : "24px",
            padding: isMobile ? "0" : "0 150px",
          }}
        >
          <div>
            Amid the geopolitical transformations, changing geoeconomics,
            conflicts and pandemic aftershocks, the world is set on its course
            for the New Global Order. In these uncertain times, it is more
            important than ever for humanity’s priorities and concerns to act as
            the guiding voice to address the multitude of challenges that face
            the world.
          </div>
          <div className="mt-5">
            <b>FII FOW </b>aims to uncover humanity’s priorities, and helping
            world leaders identify the right pathways to solve for these
            priorities. We reached out to ~60% of the representative population
            of the world through our FII PRIORITY Global Survey, to capture
            people’s concerns, aspirations, and expectations. These findings are
            provided in the insights report, FII PRIORITY Compass, and an
            interactive web-tool, FII PRIORITY Compass Navigator, both powered
            by FII Institute.
          </div>
          <div className="mt-5">
            <b>FII FOW</b> Compass, the insights report, highlights findings and
            interpretation of humanity’s top priorities. FII PRIORITY Compass
            has two versions: Executive Report and Full Report, both available
            at www.FIIPRIORITYcompass.org.
          </div>
          <div className="mt-5">
            <b>FII FOW</b> Compass Navigator, an interactive web-tool, allows
            the interested stakeholders to explore the data of FII PRIORITY
            Global Survey through an interactive and digital interface. FII
            PRIORITY Compass Navigator may be accessed
            at www.FIIPRIORITYcompass.org.
          </div>
        </div>
      </div>
    </div>
  );
};
export default FutureOfWork;
