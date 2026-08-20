import { ProgressBarProps } from "@/types";
import CustomImage from "./CustomImage";
import { CONSTANTS } from "@/JSONData";
import style from "@/styles/style.module.css";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const HorizontalProgressBar = ({
  text = "",
  icon = "",
  value = 0,
  mainWidth = "",
  filterValue = 0,
}: ProgressBarProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;


  const styles: any = {
    width: mainWidth,
  };

  const MainStyles: any = {
    minHeight: "50px",
    height: "auto",
    borderRadius: "16px",
    backgroundColor: CONSTANTS.LIGHTBACKGROUND,
    position: "relative",
  };

  const BarStyle: any = {
    textAlign: "left",
    borderRadius: "12px",
    width: `${value}%`, //will be changed temp value
    backgroundColor: !value
      ? "rgb(241, 245, 236)"
      : value > 80
      ? CONSTANTS.GREEN
      : value > 60
      ? CONSTANTS.LIGHTGREEN
      : value > 40
      ? CONSTANTS.YELLOW
      : value > 20
      ? CONSTANTS.ORANGE
      : CONSTANTS.RED,
  };
  const emptyBarStyle: any = {
    position: "absolute",
    color: "black",
    marginRight: `${value * (isMobile ? 5 : 9)}px`,
    fontWeight: 600,
  };

  const handleStylee: any = () => {
    return filterValue == 1
      ? {
          marginLeft: icon ? "5px" : 10,
          display: "flex",
          alignItems: "center",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          width: "100%",
          gap: "10px",
        }
      : {};
  };

  return (
    <div className="p-0 mt-2 p-2 col-md-12" style={MainStyles}>
      <div className="row">
        <div
          className={`${
            width < 1400 ? "col-md-12" : "col-md-4"
          } col-sm-12 d-flex align-items-center`}
        >
          <div style={handleStylee()}>
            {icon && <CustomImage src={icon} height={32} width={64} />}
            <span
              style={{ marginLeft: icon ? 10 : 0 }}
              className={style.insideBarText}
            >
              {text}
            </span>
          </div>
        </div>
        <div
          className={`${width < 1400 ? "col-md-12" : "col-md-8"} col-sm-12 ${
            isMobile ? "mt-3" : ""
          }`}
          style={{
            height: "auto",
            textAlign: "right",
            marginTop: width < 1400 ? "5px" : "",
          }}
          dir="RTL"
        >
          <div
            className="progress"
            style={{
              height: "100%",
              minHeight: "50px",
              backgroundColor: "transparent",
            }}
          >
            <div
              className={`progress-bar ${isMobile ? "col-md-12" : ""} `}
              role="progressbar"
              style={BarStyle}
              aria-valuenow={25}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                style={
                  value <= 5
                    ? emptyBarStyle
                    : {
                        padding: "0px 2px",
                        marginLeft: 5,
                        fontWeight: 600,
                        color: !value
                          ? "black"
                          : value > 40
                          ? "black"
                          : "white",
                      }
                }
              >
                {value == null || isNaN(value) ? "0%" : `${value}%`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HorizontalProgressBar;
