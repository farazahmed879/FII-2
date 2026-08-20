import { CONSTANTS } from "@/JSONData";
import { CheckboxListProps, Item } from "@/types";
import React, { FC, useState } from "react";
import CustomButton from "./CustomButton";

const CustomCheckbox = ({
  items,
  handleChange,
  checkedItems,
  selectAll,
}: CheckboxListProps) => {
  return (
    <div>
      <a onClick={selectAll} className="m-3" style={{ cursor: "pointer", borderBottom: '1px solid' }}>
        Select All
      </a>
      {items.map((item: Item, index: number) => (
        <div key={index} className="form-check m-3">
          <input
            className="form-check-input"
            
            type="checkbox"
            id={`flexCheckDefault-${item.value}`}
            checked={checkedItems.includes(item.value)}
            onChange={() => handleChange(item.value)}
          />
          <label
            className="form-check-label"
            htmlFor={`flexCheckDefault-${item.value}`}
          >
            {item.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default CustomCheckbox;
