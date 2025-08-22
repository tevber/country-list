"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const params = useParams();
  const countryName = params.CountryName;
  const [countries, setCountries] = useState([]);

  const fetchData = async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    const data = await response.json();
    console.log(data);
    setCountries(data);
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="text-[45px] border-b-1 border-gray-300 font-semibold">
        FLAGS OF THE WORLD
      </div>
      <div className="flex flex-row">
        <button
          type="button"
          className=""
          onClick={() => router.push(`/client-side`)}
        >
          <div className="border-8 border-black rounded-[200px] flex justify-center align-middle bg-black text-white h-[40px] w-[40px]">
            back
          </div>
        </button>
        <div className="text-[150px] border-b-1 border-b-gray-300 pr-[70vw] font-bold">
          {countryName}
        </div>
      </div>
      {countries.map((country, index) => {
        return (
          <div key={index} className=" rounded-[10px] gap-[3px] ">
            <div className="p-[50px] flex flex-row">
              <img src={country.flags.png} className="h-[300px] w-[550px]" />
              <div className="pl-[50px] flex flex-col">
                <div className=" flex flex-col mx-[100px]">
                  <div className="text-[20px] text-gray-500">capital</div>
                  <div className="text-[30px] gap-x-10">
                    {country.name.common}
                  </div>
                </div>
                <div className=" flex flex-col mx-[100px]">
                  <div className=" flex flex-col">
                    <div className="text-[20px] text-gray-500">Area</div>
                    <div className="text-[30px] gap-x-10">
                      {country.area} km
                    </div>
                  </div>
                  <div className=" flex flex-col">
                    <div className="text-[20px] text-gray-500">Population</div>
                    <div className="text-[30px] gap-x-10">
                      {country.population}
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-[50px] flex flex-col">
                <div className=" flex flex-col mx-[100px]">
                  <div className="text-[20px] text-gray-500">Location</div>
                  <div className="text-[30px] gap-x-10">
                    {country.subregion}
                  </div>
                </div>
                <div className=" flex flex-col mx-[100px]">
                  <div className="text-[20px] text-gray-500">continent</div>
                  <div className="text-[30px] gap-x-10">{country.region}</div>
                </div>
                <div className=" flex flex-col mx-[100px]">
                  <div className="text-[20px] text-gray-500">Map</div>
                  <a href={country.maps.googleMaps} className="text-[30px]">
                    See in google maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Page;
