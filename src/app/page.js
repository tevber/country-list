"use client";

import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";

const Page = () => {
  const router = useRouter();
  const [countries, setCountries] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );

    const data = await response.json();
    setCountries(data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  const filteredvalues = countries.filter((country) => {
    return country.name.common.toLowerCase().includes(inputValue.toLowerCase());
  });
  return (
    <div>
      <div className="text-[50px] border-b-1 border-b-gray-500">
        Flags of the world
      </div>
      <div className="flex place-content-between text-[30px] p-5">
        <div>{countries.length} countries in the world right now</div>
        <input
          className="flex justify-end border-1 rounded-[10px]  border-black"
          placeholder="search country"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
        />{" "}
      </div>
      <div>
        <div className="flex justify-center ">
          <div className="w-[130vh] flex flex-wrap gap-[50px]">
            {filteredvalues.length > 0 ? (
              filteredvalues.map((country, index) => {
                return (
                  <div
                    key={index}
                    className="border-[2px] rounded-[10px] gap-[3px] p-[15px] border-gray-300"
                  >
                    <button
                      type="button"
                      onClick={() => router.push(`/${country.name.common}`)}
                    >
                      <img
                        src={country.flags.png}
                        className="h-[200px] w-[300px]"
                      />
                      <div className="flex justify-center">
                        {" "}
                        {country.name.common}{" "}
                      </div>
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="text-[100px]">none found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
