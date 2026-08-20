import { Item, MultipleProgressBarProps } from "@/types";
import CustomImage from "./CustomImage";
import { sortObject, splitPercenteage } from "@/helper";
import { CONSTANTS } from "@/JSONData";
import style from "@/styles/style.module.css";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const MultipleAnswerProgressBar = ({
  text = "",
  icon = "",
  data = {},
  mainWidth = "",
  isThemePage = false,
}: MultipleProgressBarProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const newData = sortObject(data);

  const getColor = (index: number) => {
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
      ? CONSTANTS.RED
      : index == 1
      ? CONSTANTS.ORANGE
      : index == 2
      ? CONSTANTS.YELLOW
      : index == 3
      ? CONSTANTS.LIGHTGREEN
      : CONSTANTS.GREEN;
  };

  const handleBorderRadius = (index = 0) => {
    const BRR = "12px 0px 0px 12px ";
    const BRL = "0px 12px 12px 0px";
    const BRM = "0px 0px 0px 0px";
    if (Object.keys(data).length > 2)
      return index == 0 ? BRL : index == length - 1 ? BRR : BRM;

    return index == 0 ? BRR : index == length - 1 ? BRL : BRM;
  };

  const Bar = ({ value, index, length, key }: any) => {
    return (
      <>
        <div
          key={key}
          className="progress-bar "
          role="progressbar"
          style={{
            textAlign: "left",
            borderRadius: handleBorderRadius(index),
            width: `${value}`,
            backgroundColor: getColor(index),
          }}
          aria-valuenow={25}
          aria-valuemin={0}
          aria-valuemax={100}
        ></div>
      </>
    );
  };

  const BottomBar = ({ val, index }: any) => {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            marginLeft: 10,
            backgroundColor: getColor(index),
            height: "15px",
            width: "15px",
            borderRadius: "50px",
          }}
        ></div>
        <div
          style={{
            marginLeft: 5,
            fontSize: width < 370 ? "10px" : width < 1050 ? ".8rem" : "1rem",
            marginTop: width < 370 ? "5px" : 0,
          }}
        >
          {val}
        </div>
      </div>
    );
  };

  const HandleBarData = ({ data, newData }: any) => {
    const totalPercentage = newData.reduce((a: number, b: any) => {
      const val = b?.value?.toString().replace("%", "").trim();
      const per = !isNaN(parseInt(val)) ? parseInt(val) : 0;
      return a + per;
    }, 0);

    const remaining = 100 - totalPercentage;

    const updatedBar: Item[] = newData.map((val: Item, index: number) => {
      if (index == newData.length - 1) {
        return {
          key: val.label,
          value: `${parseInt(val.value.replace("%", "")) + remaining}%`,
        };
      }
      return { key: val.label, value: val.value };
    });

    return (
      <>
        {data && Object.keys(data).length > 2 ? (
          <>
            {updatedBar.map((e: Item, index: number) => (
              <>
                <Bar
                  key={index}
                  data={updatedBar}
                  value={e.value == "Not Captured" ? "0%" : e.value}
                  index={index}
                  length={updatedBar.length}
                  text={e.label}
                />
                {isThemePage && <span className="mt-3">{newData.value}</span>}
              </>
            ))}
          </>
        ) : (
          <>
            {Object.keys(data).map((e: string, index: number) => (
              <Bar
                key={index}
                data={data}
                e={e}
                value={data[e]}
                index={index}
                length={Object.keys(data).length}
                text={e}
              />
            ))}
          </>
        )}
      </>
    );
  };

  return (
    <div //caes Mulltiple Data in one bar
      className="p-0 mt-2 p-2 col-md-12"
      style={{
        minHeight: "50px",
        height: "auto",
        borderRadius: "16px",
        backgroundColor: CONSTANTS.LIGHTBACKGROUND,
      }}
    >
      <div className="row">
        {icon || text ? (
          <div className={`${width < 1400 ? "col-md-12" : "col-md-4"}`}>
            <div
              style={{
                marginLeft:
                  icon && width >= 1400 ? "5px" : width < 1400 ? 0 : 10,
              }}
            >
              {icon && (
                <>
                  <CustomImage src={icon} height={32} width={64} />
                </>
              )}
              <span
                style={{ marginLeft: icon ? 10 : 0 }}
                className={style.insideBarText}
              >
                {text}
              </span>
            </div>
          </div>
        ) : null}
        <div
          dir={Object.keys(data).length == 2 ? "LTR" : "RTL"}
          className={`${
            !icon && !text
              ? "col-md-12 "
              : width < 1400
              ? "col-md-12"
              : "col-md-8"
          } ${isMobile ? "mt-3" : ""}`}
          style={{
            height: "auto",
            marginTop: icon && width < 1400 ? "5px" : 0,
          }}
        >
          {/* bars */}
          <div
            className="col-md-12 progress"
            style={{ height: "auto", minHeight: "50px" }}
          >
            <HandleBarData data={data} newData={newData} />
          </div>

          {/* bottom ROw */}
          <div className="col-md-12 d-flex justify-content-between">
            {Object.keys(data).length > 2 ? (
              <>
                {newData.map((e: Item, index: number) => (
                  <BottomBar key={index} val={e.value} index={index} />
                ))}
              </>
            ) : (
              <>
                {Object.keys(data).map((e: string, index: number) => (
                  <BottomBar key={index} val={`${data[e]}`} index={index} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultipleAnswerProgressBar;
