"use client";
import CustomDropdown from "@/Components/CustomDropdown";
import { Item, SelectedQuestionType, TabProps } from "@/types";
import { useEffect, useState } from "react";
import styles from "@/styles/style.module.css";
import CustomTabs from "@/Components/CustomTabs";
import RadioButtonList from "@/Components/CustomRadioButtonList";
import LocationFilterButton from "@/Components/location-filter-buttons/page";
import CustomImage from "@/Components/CustomImage";
import {
  CONSTANTS,
  TRENDS,
  Countries,
  defaultTrendValue,
  defaultSelectedQuestion,
  defaultLocationFilterValue,
  defaultCountries,
  defaultRegionValue,
  ENDPOINTS,
} from "@/JSONData";
import CustomAccordion from "@/Components/CustomAccordion";
import GraphSection from "@/Components/graph-section/page";
import CustomCheckbox from "../CustomCheckbox";
import CustomTabsForTrends from "../CustomTabsForTrends";
import { convertMacroTrendsParam, toTitleCase } from "@/helper";
import { useRouter } from "next/navigation";
import TopRangeIndicatorBar from "../TopRangeIndicatorBar";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { API_BASE_URL } from "@/constant";

const NavigatorChildComponent = ({
  themeData = [],
  questions = [],
  isThemePage = false,
  countryData = [],
  regions = [],
  params,
}: any) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTab = width < 1200;
  const router = useRouter();
  // const [themesData, setThemesData] = useState<any>([]);
  const [country, setCountryData] = useState<any>(countryData);

  const [selectedTrend, setSelectedTrend] = useState<Item>(defaultTrendValue);
  const [selectedRegion, setSelectedRegion] =
    useState<Item>(defaultRegionValue);
  const [selectedTrendData, setSelectedTrendData] = useState<any[]>([]);
  const [selectedQuestionData, setSelectedQuestionData] =
    useState<SelectedQuestionType>(defaultSelectedQuestion);
  const [locationFilterValue, setLocationFilterValue] = useState<Item>(
    defaultLocationFilterValue
  );

  const [roundTabs, setRoundTabs] = useState<TabProps[]>([]);
  const [activeKey, setActiveKey] = useState<string>("1");
  const [answers, setAnswers] = useState<Item[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<Item>(answers?.[0]);
  const [activeItem, setActiveItem] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState<Item>(Countries?.[0]);

  const [checkedItems, setCheckedItems] = useState<string[]>(
    Countries.filter((i) => i.region == params.region).map((i) => i.value)
  );
  const [regionsData, setRegions] = useState<Item[]>([]);

  const [isOpenIndexes, setIsOpenIndexes] = useState<number[]>([]);

  const handleServerSideThemeData = (
    region = "",
    theme: Item,
    themeData: any = {}
  ) => {
    if (!region) return;

    const n = themeData[locationFilterValue.label];
    handlePriorityData(n, theme);
    // setThemesData(themeData);
  };

  const handleAccordionClick = (index: number) => {

    if (index == activeItem) setActiveItem(3);
    else setActiveItem(index);
  };

  const handleSelectAnswer = (val: Item) => {
    const result = answers.find((i) => i.value == val);
    if (result) setSelectedAnswer(result);
  };

  const handleSelectCountry = (item: string) => {
    // setAnswers([]);
    // setSelectedAnswer({ value: "", label: "" });
    const result = Countries.find((i: Item) => i.value == item);
    if (!result) return;
    setSelectedCountry(result);

    if (params.country !== result.value)
      router.push(
        `/compass-navigation/country/${result.region}/${result.value}`
      );
  };

  const selectAllCompanies = () => {
    const dc = Countries.filter((i) => i.region == selectedRegion.value).map(
      (i) => i.value
    );
    setCheckedItems(dc);
  };

  const handleCheckboxChange = (item: string) => {
    const dc = Countries.filter((i) => i.region == selectedRegion.value).map(
      (i) => i.value
    );

    if (checkedItems.length == dc.length) {
      const items = checkedItems.filter((i) => i == item);
      setCheckedItems(items);
      return;
    }
    const isChecked = checkedItems.includes(item);
    setCheckedItems(
      isChecked
        ? checkedItems.filter((i) => i !== item)
        : [...checkedItems, item]
    );
  };

  const ACCORDIODATA = [
    {
      key: 1,
      title: "Data Displayed",
      content: (
        <RadioButtonList
          options={answers}
          onChange={handleSelectAnswer}
          value={selectedAnswer?.value}
        />
      ),
      icon: CONSTANTS.DATADISPLAYICON,
    },
    {
      key: 2,
      title: "Countries",
      content: (
        <CustomCheckbox
          items={Countries.filter((i) => i.region == selectedRegion.value)}
          checkedItems={checkedItems}
          handleChange={handleCheckboxChange}
          selectAll={selectAllCompanies}
        />
      ),
      icon: CONSTANTS.FLAGICON,
    },
  ];

  const items: Item[] = TRENDS;
  // const regions: Item[] = REGIONS;

  const LocationFilter: Item[] = [
    {
      value: 1,
      label: "Country",
      icon: (
        <CustomImage
          src={
            locationFilterValue.value == 1
              ? CONSTANTS.FLAGICONW
              : CONSTANTS.FLAGICON
          }
          height={16}
          width={16}
        />
      ),
    },
    {
      value: 2,
      label: "Sector",
      icon: (
        <CustomImage
          src={
            locationFilterValue.value == 2
              ? CONSTANTS.SECTORICONW
              : CONSTANTS.SECTORICON
          }
          height={16}
          width={16}
        />
      ),
    },
    {
      value: 3,
      label: "Position",
      icon: (
        <CustomImage
          src={
            locationFilterValue.value == 3
              ? CONSTANTS.POSITIONICONW
              : CONSTANTS.POSITIONICON
          }
          height={16}
          width={16}
        />
      ),
    },
  ];

  const findSelectedTrend = (key = "1", data: TabProps[] = []) => {
    const trend: any = data.find((i) => i.key == key);
    if (!isThemePage) setSelectedTrendData(trend?.child);
    if (isThemePage) setSelectedQuestionData(trend?.child);
    if (!trend.child || (trend?.child.answersAvailable == "No" && width > 0 && width < 768)) {
      setIsOpenIndexes([]);
    } else setIsOpenIndexes([0]);

    handleAnswerData(trend?.child);
  };

  const handleTabSelect = (key: string) => {
    if (key == activeKey) return;
    setCheckedItems(Countries.filter((i) => i.region == params.region).map((i) => i.value));
    if (isThemePage) {
      setAnswers([]);
      setSelectedAnswer({ value: "", label: "" });
    }
    setActiveKey(key);
    findSelectedTrend(key, roundTabs);
  };

  const handleSelectTrend = (item: number) => {
    setCheckedItems(defaultCountries);

    setAnswers([]);
    setSelectedAnswer({ value: "", label: "" });
    const trend = items.find((i: Item) => i.value == item);
    if (trend) setSelectedTrend(trend);
    if (isThemePage && trend) {
      handleRoundTabData(
        themeData[locationFilterValue.label][trend?.label],
        "1"
      );
    }
  };

  const handleSelectRegion = (item: any) => {


    const regio = regionsData.find((i: Item) => i.value == item);
    if (!regio) return;

    // setSelectedRegion(regio);

    if (params.country !== item)
      router.push(`/compass-navigation/theme/${selectedTrend.value}/${item}`);

    // handleServerSideThemeData(item, selectedTrend, themeData);
    // getThemeDataByRegion(item, selectedTrend);
    const selectedCountries = Countries.filter(
      (i) => i.region == regio.value
    ).map((i) => i.value);

    // handleAccordionClick()

    setCheckedItems(selectedCountries);
    // const n = themesData[locationFilterValue.label];
    // handlePriorityData(n, selectedTrend)
  };

  //it is used in the case of country data
  const handleRoundTabData = (data: any, tabKey: string) => {
    setActiveKey(tabKey);
    if (!data) return;
    const tabs: TabProps[] = [];
    Object.keys(data).map((e, index) => {
      const obj: TabProps = {
        key: `${index + 1}`,
        label: `${index + 1}`,
        content: e,
        child: data[e],
      };
      if (!roundTabs.some((e) => e?.content == e?.toString())) tabs.push(obj);
    });
    setRoundTabs(tabs);
    findSelectedTrend(tabKey, tabs);
  };

  const handleLocationFilter = (e: Item) => {
    if (e?.value == locationFilterValue?.value) return;
    setCheckedItems(
      Countries.filter((i) => i.region == params.region).map((i) => i.value)
    );
    setLocationFilterValue(e);
    if (isThemePage) {
      setAnswers([]);
      setSelectedAnswer({ value: "", label: "" });
      handlePriorityData(themeData[e.label], selectedTrend);
      if (!answers.length && isMobile) setIsOpenIndexes([]);
      else setIsOpenIndexes([0]);
    }
  };

  const handlePriorityData = (data: any = [], trend: Item) => {
    handleRoundTabData(data[trend?.label], activeKey);
  };

  const handleAnswerData = (data: any = {}) => {
    if (!data || data.answersAvailable == "No") return;
    if (isThemePage) {
      const answersData = Object.keys(data?.data).map(
        (e: any, index: number) => {
          return {
            value: index + 1,
            label: e,
          };
        }
      );

      setAnswers(answersData);
    }
  };
  const filterAcccordionData = () => {
    let filteredData = ACCORDIODATA;

    // Filter based on location filter value
    if (locationFilterValue.value != 1) {
      filteredData = ACCORDIODATA.filter((i) => i.key !== 2);
    }

    // Filter based on selected question data
    if (selectedQuestionData.answersAvailable === "No") {
      filteredData = filteredData.filter((i) => i.key !== 1);
    }
    return filteredData;
  };

  const getIcons = (e: string) => {
    if (e == "mena") return CONSTANTS.MENAMAP_GREEN;
    if (e == "europe") return CONSTANTS.EUROPMAP_GREEN;
    if (e == "latam") return CONSTANTS.LATHAMMAP_GREEN;
    if (e == "africa") return CONSTANTS.AFRICAMAP_GREEN;
    if (e == "na") return CONSTANTS.NORTHAMERICA_GREEN;
    if (e == "asia") return CONSTANTS.ASIA_GREEN;

    return "";
  };

  useEffect(() => {
    if (isOpenIndexes.length === 0) {
      setIsOpenIndexes([0]);
    }
  }, []);

  useEffect(() => {
    if (answers.length) {
      setSelectedAnswer(answers?.[0]);
    }
  }, [answers]);

  useEffect(() => {
    if (params?.country) {
      const result = params?.country
        ? Countries?.find(
          (i) => i.value == convertMacroTrendsParam(params?.country)
        )
        : Countries?.[0];
      if (result) setSelectedCountry(result);
      if (!isThemePage && !roundTabs.length) handleRoundTabData(country, "1");
    }

    if (params?.theme && params.region) {
      // const order = ["mena", "latam", "na", "europe", "africa"];

      const order = ["africa", "asia", "europe", "latam", "mena", "na"];

      const sortedRegions = [...regions].sort(
        (a, b) => order.indexOf(a) - order.indexOf(b)
      );
      const data = sortedRegions.map((e: string) => {
        return {
          value: e,
          label:
            e == "na"
              ? "North America"
              : e == "latam" || e == "mena"
                ? e.toUpperCase()
                : toTitleCase(e),
          icon: getIcons(e),
        };
      });
      setRegions(data);
      const theme = params?.theme
        ? TRENDS?.find((i) => i.value == convertMacroTrendsParam(params?.theme))
        : TRENDS?.[0];

      const regio = data.find((i: Item) => i.value == params.region);
      if (!regio) return;

      setSelectedRegion(regio);

      if (theme) {
        setSelectedTrend(theme);
        handleServerSideThemeData(params.region, theme, themeData);
        // getThemeDataByRegion(selectedRegion.value, theme);
        // if (themesData && isThemePage) {
        //   handlePriorityData(themesData[locationFilterValue.label], theme);
        // }
      }
    }
  }, [params]);

  return (
    <div
      className={`${!isTab ? "container" : ""}`}
      style={{
        minHeight: "80vh",
        marginTop: isMobile ? 100 : width < 992 ? 80 : 100,
      }}
    >
      <div
        className={`${isMobile ? "m-2 mt-5" : `${styles.sectionPadding}  mt-4`
          } col-md-12`}
      >
        <div className="row">
          <div className="col-md-12">
            {/* Above Section before Seperator */}
            <div className="row">
              <div
                className="col-md-4 mt-1"
                style={{ paddingRight: isMobile || isTab ? "" : "41px" }}
              >
                {isThemePage ? (
                  <div style={{ display: "grid", gap: "10px" }}>
                    <CustomDropdown
                      options={items}
                      onSelect={handleSelectTrend}
                      placeholder="Select an option"
                      value={selectedTrend?.value}
                    />
                    <CustomDropdown
                      options={regionsData}
                      onSelect={handleSelectRegion}
                      placeholder="Select an option"
                      value={selectedRegion.value}
                    />
                  </div>
                ) : (
                  <CustomDropdown
                    options={Countries.filter((i) =>
                      regions.includes(i.region)
                    )}
                    onSelect={handleSelectCountry}
                    placeholder="Select an country"
                    value={selectedCountry.value}
                  />
                )}
              </div>
              <div
                className="col-md-8"
                style={{ paddingRight: isMobile || isTab ? "" : "30px" }}
              >
                {isThemePage ? (
                  <CustomTabs
                    tabs={roundTabs}
                    handleSelect={handleTabSelect}
                    activeKey={activeKey}
                    isThemePage={isThemePage}
                    questions={questions}
                  />
                ) : (
                  <CustomTabsForTrends
                    tabs={roundTabs}
                    handleSelect={handleTabSelect}
                    activeKey={activeKey}
                    isThemePage={isThemePage}
                    questions={questions}
                  />
                )}
              </div>
            </div>
            <hr></hr>
            {/* below section after seperator bar */}
            <div className="row mt-2">
              <div className="container">
                <div className="col-md-12">
                  <div className="row">
                    {isThemePage && (
                      <div
                        className="col-md-4 col-sm-12 mt-3"
                        style={{
                          paddingRight: isMobile || isTab ? "" : "41px",
                        }}
                      >
                        {isThemePage && (
                          <CustomAccordion
                            items={filterAcccordionData()}
                            value={activeItem}
                            handleItemClick={handleAccordionClick}
                            isOpenIndexes={isOpenIndexes}
                            setIsOpenIndexes={setIsOpenIndexes}
                          />
                        )}
                      </div>
                    )}

                    <div
                      className={`${isThemePage ? "col-md-8" : "col-md-12"
                        } col-sm-12 pl-5`}
                      style={
                        isMobile
                          ? { padding: "20px", minHeight: "80vh" }
                          : { paddingLeft: "30px", minHeight: "80vh" }
                      }
                    >
                      {isThemePage && (
                        <div className={`${isMobile ? "mt-4" : "row mt-3"}`}>
                          <div
                            style={
                              width < 550
                                ? {
                                  display: "grid",
                                  gridTemplateColumns: "1fr",
                                }
                                : width < 770
                                  ? {
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr ",
                                    gap: "20px",
                                  }
                                  : width < 950
                                    ? {
                                      display: "grid",
                                      gridTemplateColumns: "1fr",
                                    }
                                    : {
                                      display: "grid",
                                      gridTemplateColumns: ".5fr 1.5fr",
                                    }
                            }
                          >
                            <div
                              className={`${isMobile ? "col-md-12" : "col-md-4 "
                                } "col-sm-12 p-0"`}
                            >
                              <TopRangeIndicatorBar
                                selectedAnswer={selectedAnswer}
                                selectedQuestion={selectedQuestionData}
                              />
                            </div>
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns: "1fr",
                              }}
                            >
                              <LocationFilterButton
                                data={LocationFilter}
                                handleClick={(e: Item) =>
                                  handleLocationFilter(e)
                                }
                                selectedId={locationFilterValue.value}
                                classNames={`${isMobile
                                  ? "d-flex justify-content-center"
                                  : "d-flex justify-content-end"
                                  }`}
                                width={width < 400 ? "100%" : "120px"}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                      {isThemePage && (
                        <div
                          style={{
                            fontWeight: 500,
                            fontStyle: "normal", // "Medium" isn't valid, use 'normal' or 'italic'
                            fontSize: "24px",
                            lineHeight: "24px",
                            letterSpacing: "-0.025em", // -2.5% ≈ -0.025em
                            marginTop: isMobile ? "10px" : 0,
                          }}
                        >
                          {selectedRegion.label}
                        </div>
                      )}

                      <GraphSection
                        filterCountries={checkedItems}
                        isThemePage={isThemePage}
                        selectedTrendData={selectedTrendData}
                        selectedQuestionData={selectedQuestionData}
                        selectedAnswer={selectedAnswer}
                        locationFilterValue={locationFilterValue}
                        questions={questions}
                        themeData={themeData}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigatorChildComponent;
