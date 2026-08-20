import { AccordionTypes } from "@/types";
import React, { useEffect, useState } from "react";
import CustomImage from "./CustomImage";

const CustomAccordion = ({
  items = [],
  value = 0,
  handleItemClick,
  isOpenIndexes,
  setIsOpenIndexes,
}: {
  items: AccordionTypes[];
  value: number;
  handleItemClick: any;
  isOpenIndexes: number[];
  setIsOpenIndexes: any;
}) => {
  const handleChange = (idx: number) => {
    if (isOpenIndexes.includes(idx)) {
      setIsOpenIndexes(isOpenIndexes.filter((i) => i !== idx));
    } else {
      setIsOpenIndexes([...isOpenIndexes, idx]);
    }
  };

  return (
    <div
      className="accordion custom-accordion"
      id="accordionExample"
      style={{ borderRadius: "50px" }}
    >
      {items.map((item: AccordionTypes, index: number) => (
        <div className="accordion-item" key={index}>
          <h2 className="accordion-header" id={`heading${index + 1}`}>
            <button
              className={`accordion-button
                ${isOpenIndexes.includes(index) ? "active" : ""}`}
              type="button"
              onClick={() => handleChange(index)}
              aria-expanded={isOpenIndexes.includes(index) ? "true" : "false"}
              aria-controls={`collapse${index + 1}`}
            >
              <div>
                <CustomImage src={item.icon} height={20} width={20} />
                <span style={{ fontSize: "16px", fontWeight: 600 }}>
                  {item.title}
                </span>
              </div>
            </button>
          </h2>
          <div
            id={`collapse${index + 1}`}
            className={`accordion-collapse collapse ${
              isOpenIndexes.includes(index) ? "show" : ""
            }`}
            aria-labelledby={`heading${index + 1}`}
          >
            <div className="accordion-body">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomAccordion;
