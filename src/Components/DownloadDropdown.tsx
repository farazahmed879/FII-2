import { Report } from "@/types";
import React, { useState } from "react";
import style from "@/styles/style.module.css";
import CustomImage from "./CustomImage";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import Link from "next/link";
import { color } from "highcharts";

interface DownloadDropdownProps {
  options: Report[];
  onSelect: any;
  placeholder: string;
  value: string;
}

const DownloadDropdown = ({
  options = [],
  onSelect,
  placeholder = "",
  value = "",
}: DownloadDropdownProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  let text: any = value.toString();

  if (options.length) {
    const data = options.find((o) => o.value === value);
    if (data) {
      text = (
        <div
          className="d-flex align-items-center gap-2"
          style={{ marginLeft: "10px" }}
        >
          {/* <CustomImage src={data.icon} height={20} width={20} />
           */}

          <svg
            width="16"
            height="16"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.8 9L9 12.2M9 12.2L12.2 9M9 12.2V5.8M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
              stroke="#FFFFFF"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ fontSize: "12px", fontWeight: 500 }}>
            {data.label}
          </span>
        </div>
      );
    }
  }

  return (
    <>
      <div className="dropdown download-report-dropdown py-2 ">
        <button
          className={`btn download-dropdown-btn btn-dark`}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span style={{ marginRight: "3px" }}>{text}</span>

          <span style={{ marginLeft: "3px" }}>
            <CustomImage src={"/icons/down-arrow.svg"} height={4} width={8} />
          </span>
        </button>
        <ul className="dropdown-menu" style={{ zIndex: 5 }}>
          <h3
            className="dropdown-header px-3 pt-2"
            style={{ color: "rgba(60, 63, 54, 1)" , fontWeight: 500 , fontSize: '14px' }}
          >
            Reports
          </h3>
          {options
            .filter((i) => i.value != "S0")
            .map((item: Report, index: number) => (
              <li key={index}>
                <button
                  className="btn dropdown-item"
                  onClick={(e) => onSelect(item.value)}
                >
                  <div>
                    <CustomImage src={item.icon} height={20} width={20} />

                    <span
                      style={{
                        fontSize: width < 1200 && !isMobile ? 12 : 12,
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <Link
                    href={item.link}
                    target="_blank"
                    download={item.text}
                  >
                    <div className={`btn outlined-btn`}>Download</div>
                  </Link>
                </button>
              </li>
            ))}
        </ul>
      </div>
    </>
  );
};

const CustomDropdownX = ({
  options = [],
  onSelect,
  placeholder = "",
  value = "",
}: DownloadDropdownProps) => {
  return (
    <select
      className={`form-select ${style.dropDownStyle}`}
      aria-label={placeholder}
      style={{ borderRadius: "50px", height: "50px" }}
      value={value}
      onChange={(e) => onSelect(e.target.value)}
    >
      {options.map((item: Report, index: number) => (
        <option value={item.value} key={index}>
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-0-circle"
              viewBox="0 0 16 16"
            >
              <path d="M7.988 12.158c-1.851 0-2.941-1.57-2.941-3.99V7.84c0-2.408 1.101-3.996 2.965-3.996 1.857 0 2.935 1.57 2.935 3.996v.328c0 2.408-1.101 3.99-2.959 3.99M8 4.951c-1.008 0-1.629 1.09-1.629 2.895v.31c0 1.81.627 2.895 1.629 2.895s1.623-1.09 1.623-2.895v-.31c0-1.8-.621-2.895-1.623-2.895" />
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8" />
            </svg>
            {item.label}
          </>
        </option>
      ))}
    </select>
  );
};

export default DownloadDropdown;
