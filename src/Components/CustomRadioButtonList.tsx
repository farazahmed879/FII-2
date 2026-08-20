import { CONSTANTS } from "@/JSONData";
import { Item, RadioButtonListProps } from "@/types";
import React from "react";

const RadioButtonList = ({
  options,
  onChange,
  value,
}: RadioButtonListProps) => {
  const handleRadioChange = (value: string) => {
    if (onChange) {
      onChange(value);
    }
  };

  return (
    <div className="">
      {options.map((option: Item, index: number) => (
        <div className="form-check m-3" key={option.value}>
          <input
            className="form-check-input "
            type="radio"
            name="flexRadioDefault"
            id={`flexRadioDefault${option.value}`}
            value={option.value}
            checked={value === option.value}
            onChange={() => handleRadioChange(option.value)}
          />
          <label
            className="form-check-label"
            htmlFor={`flexRadioDefault${option.value}`}
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default RadioButtonList;
