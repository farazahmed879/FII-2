import { Item, MultipleProgressBarProps } from "@/types";
import CustomImage from "./CustomImage";
import { sortObject, splitPercenteage } from "@/helper";
import { CONSTANTS } from "@/JSONData";
import style from "@/styles/style.module.css";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const ProgressbarNotCaptured = ({
  text = "",
  icon = "",
  data = {},
  mainWidth = "",
  isThemePage = false,
}: MultipleProgressBarProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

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
          <div className="col-md-4">
            <div style={{ marginLeft: icon ? "5px" : 10 }}>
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
          className={`${!icon && !text ? "col-md-12 " : "col-md-8"} ${
            isMobile ? "mt-3" : ""
          }`}
          style={{ height: "auto" }}
        >
          {/* bars */}
          <div
            className="col-md-12"
            style={{
              height: "auto",
              minHeight: "50px",
              fontSize: "18px",
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              marginLeft: "20px",
              marginRight: "20px",
            }}
          >
            {data}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressbarNotCaptured;
