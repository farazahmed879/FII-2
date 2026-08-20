import { TabProps } from "@/types";
import style from "@/styles/style.module.css";
import { CONSTANTS } from "@/JSONData";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import CustomImage from "./CustomImage";
import { replaceStar } from "@/helper";

const CustomTabs = ({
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
    <>
      <ul
        className={`nav nav-pills mb-3 d-flex ${isMobile ? "mt-3" : ""}`}
        id="pills-tab"
        role="tablist"
      >
        {tabs.map((tab: TabProps, index: number) => {
          const isActive = tab.key === activeKey;
          return (
            <li
              className="nav-item"
              role="presentation"
              key={index}
              style={{
                backgroundColor: "transparent",
                padding: 2,
                position: "relative",
                cursor: "pointer",
              }}
            >
              <button
                className={`nav-link ${
                  isActive ? style.ActiveRoundTab : style.RoundTab
                } `}
                id={`${tab?.key}`}
                data-bs-toggle="pill"
                data-bs-target={`#${tab?.key}`}
                type="button"
                role="tab"
                aria-controls={`${tab.key}`}
                aria-selected={isActive}
                onClick={() => handleSelect(tab.key)}
                style={{ height: 48, width: 48 }}
              >
                {tab.key}
              </button>
              {tab?.content.includes("star") && (
                <div style={{ position: "absolute", top: -4, right: 3 }}>
                  <CustomImage
                    src={CONSTANTS.ROUNDSTAR}
                    height={16}
                    width={16}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="tab-content ml-5 mt-5" id="pills-tabContent">
        {tabs.map((tab: TabProps, index: number) => {
          const isActive = tab.key === activeKey;
          return (
            <div
              key={index}
              className={`tab-pane fade ${isActive ? "show active" : ""}`}
              id={`${tab.key}`}
              role="tabpanel"
              aria-labelledby={`${tab.key}`}
            >
              <h5 className="font-weight-bold">
                {isThemePage ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    {tab?.content.includes("star") && (
                      <CustomImage
                        src={CONSTANTS.STAR}
                        height={16}
                        width={17}
                      />
                    )}
                    <div>
                      {replaceStar(tab?.content)}:
                      {questions[tab?.content]}
                    </div>
                  </div>
                ) : (
                  <>{tab?.content}</>
                )}
              </h5>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default CustomTabs;
