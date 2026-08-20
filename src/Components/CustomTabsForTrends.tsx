import { TabProps } from "@/types";
import style from "@/styles/style.module.css";
import { TRENDLOGOS, TRENDWHITELOGOS } from "@/JSONData";
import CustomImage from "./CustomImage";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const CustomTabsForTrends = ({
  tabs,
  handleSelect,
  activeKey = "0",
  isThemePage = false,
  questions = {},
}: {
  tabs: TabProps[];
  handleSelect?: any;
  activeKey: string;
  isThemePage: boolean;
  questions?: any;
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  return (
    <div>
      <ul
        className={`nav nav-pills mb-3 ${isMobile ? "mt-3" : ""}`}
        id="pills-tab"
        role="tablist"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.key === activeKey;
          return (
            <li
              className="nav-item d-flex align-items-center"
              role="presentation"
              key={index}
              style={{
                backgroundColor: "transparent",
                padding: 2,
                cursor: "pointer",
              }}
            >
              <button
                className={`nav-link ${
                  isActive ? style.ActiveRoundTab : style.RoundTab
                } d-flex justify-content-center align-items-center`}
                id={`${tab?.key}`}
                data-bs-toggle="pill"
                data-bs-target={`#${tab?.key}`}
                type="button"
                role="tab"
                aria-controls={`${tab.key}`}
                aria-selected={isActive}
                onClick={() => handleSelect(tab.key)}
                style={{
                  backgroundColor: isActive
                    ? "rgba(225, 232, 217, 1)"
                    : "rgba(0, 86, 69, 1)",
                  height: 48,
                  width: 48,
                }}
              >
                <CustomImage
                  src={
                    isActive ? TRENDLOGOS[tab?.key] : TRENDWHITELOGOS[tab?.key]
                  }
                  height={24}
                  width={24}
                />
              </button>
              {isActive && (
                <div
                  key={index}
                  className={`tab-pane fade ${isActive ? "show active" : ""} ${
                    style.tabTitleText
                  } mt-3`}
                  id={`${tab.key}`}
                  role="tabpanel"
                  aria-labelledby={`${tab.key}`}
                  style={{ margin: "10px" }}
                >
                  <h5 className="font-weight-bold">
                    {isThemePage ? (
                      <>Q: {questions.questions[`${tab?.content}`]} </>
                    ) : (
                      <>{tab?.content.replace("star_", "")}</>
                    )}
                  </h5>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default CustomTabsForTrends;
