import React, { useEffect, useState } from "react";
import axios from "axios";

const CountryRegion = () => {
  const [regions, setRegions] = useState({});
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [allCountries, setAllCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://restcountries.com/v3.1/all");
        setAllCountries(res.data);

        const grouped = res.data.reduce((acc, c) => {
          const region = c.region || "Unknown";
          if (!acc[region]) acc[region] = [];
          acc[region].push(c);
          return acc;
        }, {});
        setRegions(grouped);
        setFilteredCountries(res.data); // Initially show all
      } catch (err) {
        console.error("Error fetching countries", err);
      }
    };
    fetchData();
  }, []);

  // Filter countries when selectedRegion changes
  useEffect(() => {
    if (selectedRegion === "All") {
      setFilteredCountries(allCountries);
    } else {
      setFilteredCountries(regions[selectedRegion] || []);
    }
  }, [selectedRegion, regions, allCountries]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Countries by Region</h2>

      {/* Filter buttons */}
      <div style={{ marginBottom: "1.5rem" }}>
        <button
          onClick={() => setSelectedRegion("All")}
          style={{
            marginRight: "0.5rem",
            padding: "0.5rem 1rem",
            background: selectedRegion === "All" ? "#0ea5e9" : "#ddd",
            color: selectedRegion === "All" ? "#fff" : "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          All
        </button>
        {Object.keys(regions).map((region) => (
          <button
            key={region}
            onClick={() => setSelectedRegion(region)}
            style={{
              marginRight: "0.5rem",
              padding: "0.5rem 1rem",
              background: selectedRegion === region ? "#0ea5e9" : "#ddd",
              color: selectedRegion === region ? "#fff" : "#000",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Show countries filtered by selected region */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filteredCountries.map((country) => (
          <div
            key={country.cca3}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "1rem",
              background: "#fff",
            }}
          >
            <img
              src={country.flags.svg}
              alt={country.name.common}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "0.5rem",
              }}
            />
            <h3>{country.name.common}</h3>
            <p>
              <strong>Region:</strong> {country.region || "N/A"}
            </p>
            <p>
              <strong>Code:</strong> {country.cca2} / {country.cca3}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryRegion;
