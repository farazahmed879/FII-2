import { replaceStar, splitPercenteage } from "@/helper";
import HorizontalProgressBar from "../HorizontalProgressBar";
import TopRangeIndicatorBar from "../TopRangeIndicatorBar";
import MultipleAnswerProgressBar from "../MultipleAnswerProgressBar";
import { CONSTANTS, COUNTRYFLAGS } from "@/JSONData";
import { Item, SelectedQuestionType } from "@/types";
import style from "@/styles/style.module.css";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import CustomImage from "../CustomImage";
import ProgressbarNotCaptured from "../ProgressbarNotCaptured";

const GraphSection = ({
  isThemePage,
  selectedTrendData,
  selectedQuestionData,
  selectedAnswer,
  locationFilterValue,
  filterCountries = [],
  questions = {},
  themeData = {},
}: {
  isThemePage: boolean;
  selectedTrendData: any[];
  selectedQuestionData: SelectedQuestionType;
  selectedAnswer: Item;
  locationFilterValue: Item;
  filterCountries: string[];
  questions?: any;
  themeData?: any;
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  const HandleCountryWiseGraph = () => {
    return (
      <>
        {selectedTrendData.map((e: any, i: number) => {
          return (
            <div className={`${isMobile ? "" : "row"} "mt-3`} key={i}>
              <div className="row">
                {e?.question && (
                  <div className="col-md-12 p-0">
                    <div className="row">
                      <div
                        className={`pt-3 ${style.questionText} col-md-7 `}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        {e?.question.includes("star_") && (
                          <CustomImage
                            src={CONSTANTS.STAR}
                            height={16}
                            width={17}
                          />
                        )}{" "}
                        <div>
                          {replaceStar(e?.question)}: {questions[e?.question]}
                        </div>
                      </div>

                      <div className="pt-3 mt-2 col-md-3 col-sm-12 offset-md-2 d-flex justify-content-end">
                        <TopRangeIndicatorBar
                          selectedQuestion={e}
                          data={e?.answers || e.subAnswers}
                          dataKey={e?.answers ? "answers" : "subAnswers"}
                          catagory={2} //using in country data
                        />
                      </div>
                    </div>
                  </div>
                  // </div>
                )}
              </div>
              {e?.gradientAvailable == "No" ? (
                <div className="row mt-1">
                  {e?.answers &&
                    Object.keys(e?.answers).map(
                      (val: string, index: number) => (
                        <>
                          <HorizontalProgressBar
                            key={index + 1}
                            text={val}
                            value={splitPercenteage(e?.answers[val])}
                            mainWidth="60%"
                          />
                        </>
                      )
                    )}
                  {/* {e.footnote && (
                    <div
                      className="mt-2 col-md-12"
                      style={{ width: "100%" }}
                    >
                      <div className="row">
                        <div
                          className=""
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderRadius: "8px",
                            backgroundColor: "#c7cdbf",
                          }}
                        >
                          {e?.footnote}
                        </div>
                      </div>
                    </div>
                  )} */}
                </div>
              ) : (
                <>
                  {e?.answers &&
                    Object.keys(e?.answers).map((subKey, index) => (
                      <div key={index} className="row mt-1">
                        <MultipleAnswerProgressBar
                          key={index}
                          text={subKey}
                          data={e?.answers[subKey]}
                          isThemePage={isThemePage}
                          mainWidth="60%"
                        />
                      </div>
                    ))}
                  {e?.subAnswers && (
                    <div className="row mt-1">
                      <MultipleAnswerProgressBar
                        text={""}
                        data={e?.subAnswers}
                        isThemePage={isThemePage}
                        mainWidth=""
                      />
                    </div>
                  )}
                  {/* {e.footnote && (
                    <div
                      className="mt-2 col-md-12"
                      style={{ width: "100%" }}
                    >
                      <div className="row">
                        <div
                          className=""
                          style={{
                            marginTop: "10px",
                            padding: "10px",
                            borderRadius: "8px",
                            backgroundColor: "#c7cdbf",
                          }}
                        >
                          {e?.footnote}
                        </div>
                      </div>
                    </div>
                  )} */}
                  {/* console */}
                </>
              )}
            </div>
          );
        })}
      </>
    );
  };

  const HandlePriorityWiseGraph = ({ data }: any) => {
    const dataArr = Object.keys(data);
    const filterData =
      locationFilterValue.value == 1
        ? dataArr.filter((i: string) =>
          filterCountries.includes(i.replace(" ", ""))
        )
        : dataArr;

    return (
      <>
        {selectedQuestionData.gradientAvailable == "No" ? (
          <div className={isMobile ? "" : "row"}>
            {filterData.map((val: string, index: number) => (
              <div className="row mt-1" key={index}>
                <HorizontalProgressBar
                  key={index + 1}
                  icon={
                    locationFilterValue.value == 1
                      ? COUNTRYFLAGS[val.trim()]
                      : ""
                  }
                  text={val}
                  value={splitPercenteage(data[val])}
                  mainWidth={locationFilterValue.value == 1 ? "22%" : "60%"}
                  filterValue={locationFilterValue.value}
                />
              </div>
            ))}

            {selectedQuestionData?.footnote && (
              <div className="row mt-1">
                <div
                  className=""
                  style={{
                    marginTop: "10px",
                    padding: "10px",
                    borderRadius: "8px",
                    backgroundColor: "#c7cdbf",
                  }}
                >
                  {selectedQuestionData?.footnote}
                </div>
              </div>
            )}

            {/* The other note */}
            {isThemePage &&
              locationFilterValue.value == 2 &&
              themeData[locationFilterValue.label]?.footnote && (
                <div className="row mt-1">
                  <div
                    className=""
                    style={{
                      marginTop: "10px",
                      padding: "10px",
                      borderRadius: "8px",
                      backgroundColor: "#c7cdbf",
                    }}
                  >
                    {themeData[locationFilterValue.label]?.footnote}
                  </div>
                </div>
              )}
          </div>
        ) : isThemePage &&
          selectedQuestionData.gradientAvailable == "Yes" &&
          selectedQuestionData.answersAvailable == "Yes" ? (
          <>
            {filterData.map((val: any, index: number) => (
              <div className="row mt-1" key={index}>
                <MultipleAnswerProgressBar
                  text={val}
                  icon={COUNTRYFLAGS[val]}
                  data={data[val]}
                  mainWidth={locationFilterValue.value == 1 ? "22%" : "60%"}
                  isThemePage={isThemePage}
                  key={index}
                />
              </div>
            ))}

            {selectedQuestionData?.footnote && (
              <div
                className=""
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#c7cdbf",
                }}
              >
                {selectedQuestionData?.footnote}
              </div>
            )}

            {/* The other note */}
            {isThemePage &&
              locationFilterValue.value == 2 &&
              themeData[locationFilterValue.label]?.footnote && (
                <div className="row mt-1">
                  <div
                    className=""
                    style={{
                      marginTop: "10px",
                      padding: "10px",
                      borderRadius: "8px",
                      backgroundColor: "#c7cdbf",
                    }}
                  >
                    {themeData[locationFilterValue.label]?.footnote}
                  </div>
                </div>
              )}
          </>
        ) : (
          <div className={isMobile ? "" : "row"}>
            {filterData.map((val: any, index: number) => (
              <>
                <div className="row mt-1" key={index}>
                  <MultipleAnswerProgressBar
                    text={val}
                    icon={COUNTRYFLAGS[val]}
                    data={filterData[val]}
                    mainWidth={locationFilterValue.value == 1 ? "22%" : "60%"}
                    isThemePage={isThemePage}
                    key={index}
                  />
                </div>
              </>
            ))}
            {selectedQuestionData?.footnote && (
              <div
                className="row mt-1"
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#c7cdbf",
                }}
              >
                {selectedQuestionData?.footnote}
              </div>
            )}

            {/* The other note */}
            {isThemePage &&
              locationFilterValue.value == 2 &&
              themeData[locationFilterValue.label]?.footnote && (
                <div className="row mt-1">
                  <div
                    className=""
                    style={{
                      marginTop: "10px",
                      padding: "10px",
                      borderRadius: "8px",
                      backgroundColor: "#c7cdbf",
                    }}
                  >
                    {themeData[locationFilterValue.label]?.footnote}
                  </div>
                </div>
              )}
          </div>
        )}
      </>
    );
  };

  const HandlePriorityWiseGraphWithNoAnswers = ({ data }: any) => {
    const dataArr = Object.keys(data);
    const filterData =
      locationFilterValue.value == 1
        ? dataArr.filter((i: string) => filterCountries.includes(i.replace(' ', '')))
        : dataArr;


    return (
      <div className={isMobile ? "" : "row"}>
        {filterData.map((val: string, index: number) => (
          <div className="row mt-1" key={index}>
            <MultipleAnswerProgressBar
              key={index}
              text={val}
              icon={COUNTRYFLAGS[val]}
              data={data[val]}
              mainWidth={locationFilterValue.value == 1 ? "30%" : "60%"}
              isThemePage={isThemePage}
            />
          </div>
        ))}

        {selectedQuestionData?.footnote && (
          <div
            className=""
            style={{
              marginTop: "10px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "#c7cdbf",
            }}
          >
            {selectedQuestionData?.footnote}
          </div>
        )}

        {/* The other note */}
        {isThemePage &&
          locationFilterValue.value == 2 &&
          themeData[locationFilterValue.label]?.footnote && (
            <div className="row mt-1">
              <div
                className=""
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#c7cdbf",
                }}
              >
                {themeData[locationFilterValue.label]?.footnote}
              </div>
            </div>
          )}
      </div>
    );
  };

  const HandlePriorityWiseGraphWithNoAnswersNoGradiant = ({ data }: any) => {
    if (!data || Object.keys(data).length == 0) return;
    const notCapturedData = data["NOT CAPTURED"];

    const dataArr = Object.keys(notCapturedData);
    const filterData =
      locationFilterValue.value == 1
        ? dataArr.filter((i: string) => filterCountries.includes(i))
        : dataArr;

    return (
      <div className={isMobile ? "" : "row"}>
        {filterData.map((val: string, index: number) => (
          <div className="row mt-1" key={index}>
            <ProgressbarNotCaptured
              key={index}
              text={val}
              icon={COUNTRYFLAGS[val]}
              data={notCapturedData[val]}
              mainWidth={locationFilterValue.value == 1 ? "30%" : "60%"}
              isThemePage={isThemePage}
            />
          </div>
        ))}

        {selectedQuestionData?.footnote && (
          <div className="row mat-1">
            <div
              style={{
                padding: "10px 12px",
                marginTop: "10px",
                borderRadius: "8px",
                backgroundColor: "#c7cdbf",
              }}
            >
              {selectedQuestionData?.footnote}
            </div>
          </div>
        )}

        {/* The other note */}
        {isThemePage &&
          locationFilterValue.value == 2 &&
          themeData[locationFilterValue.label]?.footnote && (
            <div className="row mt-1">
              <div
                className=""
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#c7cdbf",
                }}
              >
                {themeData[locationFilterValue.label]?.footnote}
              </div>
            </div>
          )}
      </div>
    );
  };


  return (
    <>
      {!isThemePage && <HandleCountryWiseGraph />}

      {(isThemePage &&
        selectedQuestionData &&
        selectedQuestionData?.data &&
        selectedQuestionData?.answersAvailable === "Yes" &&
        selectedQuestionData?.data?.[selectedAnswer?.label] && (
          <>
  
            <HandlePriorityWiseGraph
              data={selectedQuestionData?.data?.[selectedAnswer?.label]}
            />
          </>
        )) ||
        (isThemePage &&
          selectedQuestionData?.answersAvailable === "No" &&
          selectedQuestionData?.gradientAvailable === "Yes" && (
            <>
              <HandlePriorityWiseGraphWithNoAnswers
                data={selectedQuestionData?.data}
              />
            </>
          )) ||
        (isThemePage &&
          selectedQuestionData?.answersAvailable === "No" &&
          selectedQuestionData?.gradientAvailable === "No" && (
            <>
              <HandlePriorityWiseGraphWithNoAnswersNoGradiant
                data={selectedQuestionData?.data}
              />
            </>
          ))}
    </>
  );
};
export default GraphSection;
