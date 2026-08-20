import { Item } from "@/types";
import React, { useState } from "react";
import style from "@/styles/style.module.css";
import CustomImage from "./CustomImage";
import useWindowDimensions from "@/hooks/useWindowDimensions";

interface CustomDropdownProps {
  options: Item[];
  onSelect: any;
  placeholder: string;
  value: number | string;
}

const CustomDropdown = ({
  options = [],
  onSelect,
  placeholder = "",
  value = 0 || '',
}: CustomDropdownProps) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  let text: any = value.toString();

  if (options.length) {
    const data = options.find((o) => o.value === value);
    if (data) {
      text = (
        <div>
          <CustomImage src={data.icon} height={20} width={20} />
          <span style={{ fontSize: "16px", fontWeight: 600 }}>
            {data.label}
          </span>
        </div>
      );
    }
  }

  return (
    <>
      <div className="dropdown custom-dropdown">
        <button
          className={`btn custom-dropdown-btn`}
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {text}
        </button>
        <ul className="dropdown-menu" style={{ zIndex: 5 }}>
          {options.map((item: Item, index: number) => (
            <li key={index}>
              <button
                className="btn dropdown-item"
                onClick={(e) => onSelect(item.value)}
              >
                <CustomImage src={item.icon} height={20} width={20} />

                <span
                  style={{
                    fontSize: width < 1200 && !isMobile ? 13 : 16,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {item.label}
                </span>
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
  value = 0,
}: CustomDropdownProps) => {
  return (
    <select
      className={`form-select ${style.dropDownStyle}`}
      aria-label={placeholder}
      style={{ borderRadius: "50px", height: "50px" }}
      value={value}
      onChange={(e) => onSelect(e.target.value)}
    >
      {options.map((item: Item, index: number) => (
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

export default CustomDropdown;
