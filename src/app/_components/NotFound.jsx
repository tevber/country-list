const countryy = (props) => {
  return (
    <div>
      <input
        className="flex justify-end h-[50px]"
        placeholder="search country"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />{" "}
      <div className="flex justify-center ">
        <div className="w-[130vh] flex flex-wrap gap-[50px] justify-center">
          {filteredvalues.map((country, index) => {
            return (
              <div
                key={index}
                className="border-[3px] rounded-[10px] gap-[3px] p-[15px]"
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
          })}
        </div>
      </div>
    </div>
  );
};

export default couuntry;
