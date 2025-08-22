"use client";

import { useState, useEffect } from "react";

const Page = () => {
  const [inputValue, setInputValue] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const handleSelect = (event) => {
    setOperator(event.target.value);
  };

  function handleClick() {
    if (operator === "+") {
      setResult(Number(inputValue) + Number(inputValue2));
    } else if (operator === "-") {
      setResult(Number(inputValue) - Number(inputValue2));
    } else if (operator === "*") {
      setResult(Number(inputValue) * Number(inputValue2));
    } else if (operator === "/") {
      setResult(Number(inputValue) / Number(inputValue2));
    }
  }

  return (
    <div className="flex flex-row gap-2.5">
      {" "}
      <input
        className="flex justify-end h-[30px]"
        type="number"
        placeholder="input number"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <select onChange={(e) => handleSelect(e)} value={operator}>
        <option>+</option>
        <option>-</option>
        <option>*</option>
        <option>/</option>
      </select>
      <input
        className="flex justify-end h-[30px]"
        type="number"
        placeholder="input number"
        value={inputValue2}
        onChange={(e) => {
          setInputValue2(e.target.value);
        }}
      />
      <button className="w-9" onClick={handleClick}>
        =
      </button>
      <div> {result}</div>
    </div>
  );
};

export default Page;
