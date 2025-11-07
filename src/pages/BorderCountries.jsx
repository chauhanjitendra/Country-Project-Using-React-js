// src/pages/BorderCountries.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BorderCountries = () => {
  const { borderCode } = useParams(); // e.g., "FRA"
  const navigate = useNavigate();
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountriesByBorder = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/alpha/${borderCode}`
        );
        const countryData = Array.isArray(res.data) ? res.data[0] : res.data;

        if (countryData.borders && countryData.borders.length > 0) {
          const bordersRes = await axios.get(
            `https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(",")}`
          );
          setCountries(bordersRes.data);
        } else {
          setCountries([countryData]);
        }
      } catch (error) {
        console.error("Error fetching border countries", error);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountriesByBorder();
  }, [borderCode]);

  if (loading) {
    return <p style={{ padding: "2rem" }}>Loading...</p>;
  }

  if (countries.length === 0) {
    return (
      <p style={{ padding: "2rem" }}>
        No countries found for border code: <strong>{borderCode}</strong>
      </p>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      {/* Back button */}
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "0.9rem 1.9rem",
          fontSize: "20px",
          borderRadius: "8px",
          border: "none",
          background: "#0ea5e9",
          color: "#fff",
          marginBottom: "1.5rem",
          cursor: "pointer",
        }}
      >
        ⬅ Back to Home
      </button>

      <h2 style={{ marginBottom: "1.5rem" }}>
        Countries bordering: <strong>{borderCode}</strong>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {countries.map((country) => (
          <div
            key={country.cca3}
            onClick={() =>
              navigate(`/country/${encodeURIComponent(country.name.common)}`)
            }
            style={{
              fontSize: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "1rem",
              background: "#fff",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              textAlign: "left",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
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
              {country.region ? (
                <span
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering card click
                    navigate(`/region/${country.region}`);
                  }}
                  style={{
                    color: "black",
                    cursor: "pointer",
                    textDecoration: "",
                  }}
                >
                  {country.region}
                </span>
              ) : (
                "N/A"
              )}
            </p>
            <p>
              <strong>Borders:</strong>{" "}
              {country.borders && country.borders.length > 0
                ? country.borders.join(", ")
                : "None"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BorderCountries;
