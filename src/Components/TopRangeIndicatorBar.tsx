import { sufficientHelper } from "@/helper";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { CONSTANTS } from "@/JSONData";
import styles from "@/styles/style.module.css";
import { Item } from "@/types";
const TopRangeIndicatorBar = ({
  marginTop = 3,
  data = {},
  selectedQuestion,
  catagory = 1,
  selectedAnswer,
  dataKey = "data",
}: {
  marginTop?: number;
  data?: any;
  selectedQuestion?: any;
  catagory?: number;
  selectedAnswer?: Item;
  dataKey?: string;
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const getColor = (index: number, data: any) => {
    if (Object.keys(data).length == 2) {
      return index == 0 ? CONSTANTS.GREEN : CONSTANTS.RED;
    }

    if (Object.keys(data).length == 4) {
      return index == 0
        ? CONSTANTS.GREEN
        : index == 1
          ? CONSTANTS.YELLOW
          : index == 2
            ? CONSTANTS.ORANGE
            : CONSTANTS.RED;
    }

    if (Object.keys(data).length == 3) {
      return index == 0
        ? CONSTANTS.GREEN
        : index == 1
          ? CONSTANTS.YELLOW
          : CONSTANTS.RED;
    }

    return index == 0
      ? CONSTANTS.GREEN
      : index == 1
        ? CONSTANTS.LIGHTGREEN
        : index == 2
          ? CONSTANTS.YELLOW
          : index == 3
            ? CONSTANTS.ORANGE
            : CONSTANTS.RED;
  };

  const BottomText = ({ result }: any) => {
    return (
      <div
        className={`d-flex justify-content-between mt-${marginTop}`}
        style={{ gap: "10px" }}
      >
        {Object.keys(result).length == 2 && (
          <>
            <p className={` ${styles.indicatorText}`}>Yes</p>
            <p className={` ${styles.indicatorText} text-end`}>No</p>
          </>
        )}
        {Object.keys(result).length == 3 && (
          <>
            <p className={` ${styles.indicatorText}`}>
              {Object.keys(result)[0]}
            </p>
            <p className={` ${styles.indicatorText} text-end`}>
              {Object.keys(result)[2]}
            </p>
          </>
        )}
        {Object.keys(result).length > 3 && (
          <>
            <p className={` ${styles.indicatorText}`}>
              {Object.keys(result)[4]}
            </p>
            <p className={` ${styles.indicatorText} text-end`}>
              {Object.keys(result)[3]}
            </p>
          </>
        )}
      </div>
    );
  };

  const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

  const YesyesData = () => {
    if (catagory == 1) {
      const d: any = Object.keys(selectedQuestion?.[dataKey]).shift();
      const key: any = Object.keys(selectedQuestion?.[dataKey][d]).shift();
      return selectedQuestion?.[dataKey][d][key];
    }
    if (catagory == 2) {
      const d: any = Object.keys(selectedQuestion?.[dataKey]).shift();
      return selectedQuestion?.[dataKey][d];
    }
  };

  const YESYES = () => {
    const result = YesyesData();


    const d = { ...result };
    ["Mostly No", "Mostly Yes", "Somewhat Yes/ Mostly No"].forEach((key) => {
      delete d[key];
      delete d[key + " "];
    });


    return (
      <div style={{ minWidth: !isMobile ? "160px" : "100%" }}>
        <div className="progress">
          {Object.keys(result).map((e: string, i: number) => {
            return (
              <div
                key={i}
                className="progress-bar"
                role="progressbar"
                style={{
                  width: `50%`,
                  backgroundColor: getColor(i, result),
                }}
              ></div>
            );
          })}
        </div>
        <BottomText result={d} />
      </div>
    );
  };

  const NoYesData = () => {
    if (catagory == 1) {
      const d: any = Object.keys(selectedQuestion?.[dataKey]).shift();
      return selectedQuestion?.[dataKey][d];
    }
    if (catagory == 2) {
      return selectedQuestion?.[dataKey];
    }
  };

  const NoYES = () => {
    const result = NoYesData();

    const n = sufficientHelper(result)

    return (
      <div style={{ minWidth: !isMobile ? "160px" : "100%" }}>
        <div className="progress">
          {Object.keys(n).map((e: string, i: number) => {
            return (
              <div
                key={i}
                className="progress-bar"
                role="progressbar"
                style={{
                  width: `50%`,
                  backgroundColor: getColor(i, n),
                }}
              ></div>
            );
          })}
        </div>
        <BottomText result={n} />
      </div>
    );
  };


  return (
    <>
      {[
        selectedQuestion?.answersAvailable,
        selectedQuestion?.answerAvailable,
      ].includes("Yes") &&
        selectedQuestion?.gradientAvailable == "No" && (
          <>

            <div style={{ width: !isMobile ? "160px" : "100%" }}>
              <div className="progress">
                {items.map((e: string, i: number) => {
                  if (selectedQuestion.gradientAvailable == "No")
                    return (
                      <div
                        key={i}
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `50%`,
                          backgroundColor: getColor(i, items),
                        }}
                      ></div>
                    );
                })}
              </div>
              <div className={`d-flex justify-content-between mt-${marginTop}`}>
                <p className={` ${styles.indicatorText}`}>High</p>
                <p className={` ${styles.indicatorText} text-end`}>Low</p>
              </div>
            </div>
          </>
        )}

      {[
        selectedQuestion?.answersAvailable,
        selectedQuestion?.answerAvailable,
      ].includes("Yes") &&
        selectedQuestion.gradientAvailable == "Yes" && (
          <>
            <YESYES />
          </>
        )}

      {[
        selectedQuestion?.answersAvailable,
        selectedQuestion?.answerAvailable,
      ].includes("No") &&
        selectedQuestion.gradientAvailable == "Yes" && (
          <>
            <NoYES />
          </>
        )}
    </>
  );
};
export default TopRangeIndicatorBar;
