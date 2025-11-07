// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import Lottie from "lottie-react";
import notFoundAnimation from "../assets/404 blue.json";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const searchTerm = location.state?.searchTerm || "";
  const filterType = location.state?.filterType || "";

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get(
          "https://restcountries.com/v3.1/all?fields=name,flags,cca2,cca3,region,borders,independent"
        );
        setCountries(res.data);
        setFilteredCountries(res.data);
      } catch (error) {
        console.error("Error fetching countries", error);
      }
    };
    fetchCountries();
  }, []);

  useEffect(() => {
    let results = countries;

    if (filterType === "independent") {
      results = results.filter((c) => c.independent === true);
    } else if (filterType === "dependent") {
      results = results.filter((c) => c.independent === false);
    }

    if (searchTerm.trim() !== "") {
      results = results.filter((country) => {
        const nameMatch = country.name.common
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const regionMatch = country.region
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());
        const codeMatch =
          country.cca2.toLowerCase() === searchTerm.toLowerCase() ||
          country.cca3.toLowerCase() === searchTerm.toLowerCase();
        return nameMatch || regionMatch || codeMatch;
      });
    }

    setFilteredCountries(results);
  }, [searchTerm, filterType, countries]);

  return (
    <div style={{ padding: "2rem" }}>
      {/* 🔹 Top Section */}
      <div
        style={{
          marginBottom: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <h2 style={{ fontSize: "1.8rem", margin: 0 }}>
          🌍 Countries ({filteredCountries.length})
        </h2>
        <p style={{ fontSize: "1rem", color: "#555" }}>
          Showing {filteredCountries.length}{" "}
          {filteredCountries.length === 1 ? "Country" : "Countries"}
          {searchTerm ? ` for "${searchTerm}"` : ""}
          {filterType ? ` filtered by ${filterType}` : ""}
        </p>
      </div>

      {filteredCountries.length > 0 ? (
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
                fontSize: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "1rem",
                background: "#fff",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                textAlign: "left",
                transition:
                  "transform 0.3s ease, box-shadow 5.9s ease, background 0.3s ease",
                cursor: "pointer",
              }}
              // ✅ Scale + shadow animation
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 8px 15px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 2px 5px rgba(0,0,0,0.1)";
              }}
            >
              {country.flags && (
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
              )}
              <h3 style={{ marginBottom: "1rem" }}>{country.name.common}</h3>
              <p>
                <strong>Code:</strong> {country.cca2} / {country.cca3}
              </p>
              <p>
                <strong>Region:</strong>{" "}
                <span
                  onClick={() => {
                    if (country.region) {
                      navigate(`/region/${country.region}`);
                    }
                  }}
                  style={{
                    color: "black",
                    cursor: "pointer",
                    textDecoration: "",
                  }}
                >
                  {country.region || "N/A"}
                </span>
              </p>
              <p>
                <strong>Borders:</strong>{" "}
                {country.borders && country.borders.length > 0
                  ? country.borders.map((borderCode, index) => (
                      <span
                        key={borderCode}
                        onClick={() => navigate(`/borders/${borderCode}`)}
                        style={{
                          color: "black",
                          cursor: "pointer",
                          display: "inline-block",
                          marginRight:
                            index !== country.borders.length - 1
                              ? "0.5rem"
                              : "0",
                        }}
                      >
                        {borderCode}
                      </span>
                    ))
                  : "None"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        // 🔹 Lottie animation when no countries found
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            border: "none",
          }}
        >
          <Lottie
            animationData={notFoundAnimation}
            loop={true}
            style={{
              width: "900px",
              height: "500px",
              position: "absolute",
              top: "-35px",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default Home;
