import styles from "@/styles/style.module.css";
import { CONSTANTS } from "@/JSONData";
import { toTitleCase } from "@/helper";

const MapCardSection = ({
	isMobile = false,
  data = {},
  selectedQuestion = 0,
  handleChange,
  width = 0,
}: {
	isMobile: boolean;
  data: any;
  selectedQuestion: number;
  handleChange?: any;
  width?: number;
}) => {
  return (
    <div className="container">
      <div className="row">
        {Object.keys(data).map((key: string, index: number) => (
          <div
            className={`${width < 992 ? "col-sm-6" : "col-md-3"} d-flex`}
            key={index}
          >
            <div
              className="card mb-3 w-100"
              style={{
                backgroundColor:
                  selectedQuestion === index
                    ? CONSTANTS.SELECTIONCOLOR
                    : CONSTANTS.MORELIGHTGRAY,
                borderColor:
                  selectedQuestion === index
                    ? CONSTANTS.SELECTIONCOLOR
                    : "#D5DEC9",
                borderRadius: 15,
                cursor: "pointer",
              }}
              onClick={() => handleChange(index)}
            >
              <div className="card-body d-flex flex-column" style={{ padding: "24px" }}>
                <button
                  type="button"
                  className="btn btn-sm btn-light rounded-pill px-3 py-1 bg-white"
                  style={{
                    borderColor: "#005645",
                    fontWeight: 600,
                    fontSize: 12,
                    color: "#3C3F36",
                    alignSelf: "flex-start",
                  }}
                >
                  {toTitleCase(key)}
                </button>
                <p
                  className={`${styles.fontSmall} mt-3 mb-0 ${
                    selectedQuestion === index ? "text-white" : ""
                  } `}
                  style={{
                    fontWeight: 500,
                    fontSize:
                      width < 992
                        ? 12
                        : width < 1199
                        ? 10
                        : width < 1400
                        ? 12
                        : 14,
                  }}
                >
                  {data[key].Question}
                </p>
              </div>
            </div>
          </div>
        ))}
        {/* {Object.keys(data).map((key: string, index: number) => (
					<div
						className="col-md-3"
						key={index}
						onClick={() => handleChange(index)}
					>
						<CustomCard
							styles={{
								backgroundColor:
									selectedQuestion === index
										? CONSTANTS.SELECTIONCOLOR
										: CONSTANTS.MORELIGHTGRAY,
								height: "150px",
							}}
						>
							<div className="container">
								<CustomButton
									text={key}
									color="white"
									textColor="black"
									margin={1}
								/>
								<p className={`${styles.fontSmall} mt-3`}>{data[key].Question}</p>
							</div>
						</CustomCard>
					</div>
				))} */}
      </div>
    </div>
  );
};

export default MapCardSection;
