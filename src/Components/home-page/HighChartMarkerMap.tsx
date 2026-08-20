"use client";

// https://www.highcharts.com/demo/maps/basic-map

// Chart.jsx
import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts/highmaps";
// import worldMap from "@highcharts/map-collection/custom/world.topo.json";
import worldMap from "@highcharts/map-collection/custom/world-highres3.topo.json";
import { useEffect, useRef, useState } from "react";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { CONSTANTS, countriesData, greyCountries } from "@/JSONData";
import proj4 from "proj4";

if (typeof window !== "undefined") {
  (window as any).proj4 = proj4;
}

export default function HighChartMarkerMap({
  answers,
  mapType,
}: {
  answers: any;
  mapType: string;
}) {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 768;

  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const chartRef = useRef<HighchartsReact.RefObject>(null);

  const mapView = {
    center: [-7.0926, 31.7917],
    zoom:
      width < 339
        ? 1
        : width < 356
          ? 1.1
          : isMobile
            ? 1.3
            : width < 1000
              ? 2
              : 1,
  };

  const getMapHeight = (width: number) => {
    if (isMobile) return 550;
    if (width < 992) return 650;
    if (width < 1400) return 700;
    return 750;
  };

  const getMarginTop = (width: number) => {
    if (width < 339) return 150;
    if (width < 487) return 120;
    if (width < 768) return 50;
    return 0;
  };

  const initialZoom = isMobile ? 1.8 : 2.5;
  const initialCenter: [number, number] = [2.632, 25];

  const baseOptions = {
    chart: {
      map: worldMap,
      height: getMapHeight(width),
      backgroundColor: "#ffffff",
      spacingTop: 0,
      spacingBottom: 0,
      margin: 0,
      marginTop: getMarginTop(width),
      panning: {
        enabled: true,
        type: "xy",
      },
      panKey: undefined,
      style: {
        zIndex: "unset",
      },
      options3d: {
        enabled: false,
      },
    },
    mapView: {
      zoom: initialZoom,
      center: initialCenter,
      maxZoom: 20,
      minZoom: 0.5,
      padding: [20, 20, 20, 20],
    },
    title: {
      text: "",
    },
    mapNavigation: {
      enabled: true,
      enableButtons: true,
      enablePan: true,
      enableTouchPan: true,
      enableDoubleClickZoom: true,
      enableDoubleClickZoomTo: true,
      enableMouseWheelZoom: true,
      enableTouchZoom: true,
      mouseWheel: {
        enabled: true,
        type: "pointer",
      },
      buttonOptions: {
        align: "right",
        verticalAlign: "middle",
        x: -20,
        theme: {
          fill: "#ffffff",
          "stroke-width": 1,
          stroke: "#cccccc",
          r: 4,
          states: {
            hover: {
              fill: "#f0f0f0",
            },
            select: {
              stroke: "#005645",
              fill: "#e6e6e6",
            },
          },
        },
      },
    },
    accessibility: {
      description: "",
    },
    plotOptions: {
      series: {
        groupPadding: 0,
        states: {
          inactive: {
            opacity: 1,
          },
          hover: {
            brightness: 0,
            enabled: false,
          },
        },
      },
    },
    credits: {
      enabled: false, // Disable Highcharts credits
    },
    series: [
      {
        name: "Countries",
        mapData: worldMap,
        borderColor: "#ffffff",
        // borderColor: '#f5fcec',
        borderWidth: 2,
        // nullColor: 'rgba(200, 200, 200, 0.3)', // Color for countries not in data
        nullColor: "#F5FCED", // Color for countries not in data
        color: "transparent", // Make all countries transparent by default
        showInLegend: false,
        enableMouseTracking: true,
        states: {
          hover: {
            borderColor: "#FFFFFF", // Change border color on hover
          },
        },
        // dataLabels: {
        // 	enabled: true,
        // 	format: '{point.name}',
        // 	style: {
        // 		color: '#333',
        // 		fontSize: '8px',
        // 		fontWeight: 'normal',
        // 		textOutline: 'none'
        // 	}
        // },
        data: [
          ...Object.keys(answers).map((countryKey, i) => {
            const countryData = countriesData.find(
              (country) => country.key === countryKey,
            );
            if (!countryData) {
              return null;
            }
            return {
              "hc-key": countryData.hcKey,
              color: "#D5DEC9",
            };
          }),
          // ...greyCountries.map((country) => {
          //   return {
          //     "hc-key": country.hcKey,
          //     color: "#f3f6f0",
          //   };
          // }),
        ],
      },
      {
        type: "mappoint",
        name: "",
        color: "transparent",
        data: [...chartData],
        dataLabels: {
          enabled: true,
          format: "{point.name}",
          align: "center",
          verticalAlign: "middle",
          y: -20,
          style: {
            fontWeight: "normal",
            fontSize: isMobile ? 7 : 9,
          },
        },
      },
    ],

    tooltip: {
      useHTML: true,
      borderColor: "transparent",
      borderWidth: 2,
      borderRadius: 30,
      backgroundColor: "transparent",
      padding: 0,
      hideDelay: 0,
      shared: false,
      followTouchMove: true,
      shadow: {
        color: "rgba(0, 0, 0, 0.2)",
        opacity: 0.1,
        offsetX: 4,
        offsetY: 4,
        width: 10,
      },
      style: {
        zIndex: 3,
        fontFamily: "var(--font-poppins)",
        fontWeight: 400,
      },
      headerFormat: "",
      formatter: function (this: any) {
        if (
          this.point &&
          this.point.hasOwnProperty("answers") &&
          this.point.answers
        ) {
          let rows = "";
          // mapType === 'Macro Trends'
          let color_count = 0;
          const all_colors = [
            CONSTANTS.RED,
            CONSTANTS.ORANGE,
            CONSTANTS.YELLOW,
            CONSTANTS.LIGHTGREEN,
            CONSTANTS.GREEN,
          ];
          for (const [key, value] of Object.entries(
            this.point.answers as Record<string, string>,
          )) {
            let label = key;
            let w = width < 350 ? 220 : width < 400 ? 250 : 280;
            // let w = 300;
            let color = "#000";
            if (mapType === "Youth") {
              w = 130;
              color = all_colors[color_count];
              if (key == "1") {
                label = `${key} - not ready`;
              }
              if (key == "5") {
                label = `${key} - ready`;
              }
              color_count++;
            } else if (mapType == "Workforce and skills") {
              color = getColorByValue(parseInt(value.replace("%", "")));
            } else {
              color = CONSTANTS.GREEN;
            }
            rows += `
							<tr>
								<td>
									<span style="color:${color}; font-size:${
                    width < 400 ? "8px" : isMobile ? "10px" : "1.2rem"
                  };margin-right: 4px;">●</span>
								</td>
								<td style="min-width: ${w}px; max-width: ${w}px; word-wrap: break-word; text-wrap: wrap;">
									<span class="text-muted">${label}:</span>
								</td>
								<td class="text-end">
									${value}
								</td>
							</tr>
						`;
          }
          return `
						<div style="padding: 15px 20px; z-index: 3; border-radius: 16px; background-color: #fff; box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.1);">
						<table border="0" cellpadding="0" cellspacing="0" class="table table-borderless table-sm mb-0 align-middle">
							<tr>
								<td colspan="3"><b>${this.point.name}</b></td>
							</tr>
							${rows}
						</table>
						</div>
					`;
        }
        return null;
      },
    },
  };

  useEffect(() => {
    (() => {
      setChartData([
        ...Object.keys(answers).map((countryKey, i) => {
          const countryData = countriesData.find(
            (country) => country.key === countryKey,
          );
          if (!countryData) {
            return null;
          }

          let value = "0%";
          if (Object.keys(answers[countryKey]).length > 0) {
            if (mapType === "Youth") {
              const values = Object.values(
                answers[countryKey] as Record<string, string>,
              ).map((v: string) => parseInt(v.replace("%", "")));

              const maxVal = Math.max(...values);
              const maxValIndex = values.indexOf(maxVal);
              const fakeValues = [10, 30, 50, 70, 90];
              value = fakeValues[maxValIndex] + "%";
            } else {
              const values = Object.values(
                answers[countryKey] as Record<string, string>,
              ).map((v: string) => parseInt(v.replace("%", "")));
              value = Math.max(...values) + "%";
            }
          }

          const valueNumber = parseInt(value.replace("%", ""));
          return {
            name: countryData.key,
            lat: countryData.lat,
            lon: countryData.lon,
            value: value,
            answers: answers[countryKey],
            marker: {
              animation: false,
              symbol:
                "url(data:image/svg+xml;base64," +
                btoa(getMarkerSvg(valueNumber)) +
                ")",
            },
          };
        }),
      ]);

      setIsLoading(false);
    })();
  }, [answers, isMobile]);

  const getMarkerSvg = (value: number) => {
    let color = "";
    if (mapType == "Macro Trends" || mapType == "Tech adoption")
      color = CONSTANTS.GREEN;
    else color = getColorByValue(value);

    const markerSVG = `
			<svg width="${isMobile ? "10" : "12"}" height="${
        isMobile ? "15" : "15"
      }" viewBox="0 0 38 80" xmlns="http://www.w3.org/2000/svg" >
				<g>
					<path d="M28.4 60.9L20.4 68.9C19.6 69.7 18.4 69.7 17.6 68.9L9.6 60.9C9.2 60.6 9 60 9 59.5V9C9 7.9 9.9 7 11 7H27C28.1 7 29 7.9 29 9V59.5C29 60 28.8 60.6 28.4 60.9Z" 
						fill="${color}" stroke="white" stroke-miterlimit="10"/>
				</g>
			</svg>
		`;

    return markerSVG;
  };

  const getColorByValue = (value: number) => {
    if (value >= 80) {
      return CONSTANTS.GREEN;
    } else if (value >= 60) {
      return CONSTANTS.LIGHTGREEN;
    } else if (value >= 40) {
      return CONSTANTS.YELLOW;
    } else if (value >= 20) {
      return CONSTANTS.ORANGE;
    } else {
      return CONSTANTS.RED;
    }
  };

  return (
    <div
      style={{ minHeight: getMapHeight(width), marginBottom: isMobile ? 0 : 0 }}
    >
      {isLoading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: 600 }}
        >
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <HighchartsReact
          ref={chartRef}
          highcharts={Highcharts}
          constructorType={"mapChart"}
          options={baseOptions}
        />
      )}
    </div>
  );
}
