// src/pages/RegionPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const RegionPage = () => {
  const { regionName } = useParams();
  const [countries, setCountries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRegionData = async () => {
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/region/${regionName}`
        );
        setCountries(res.data);
      } catch (err) {
        console.error("Error fetching region countries", err);
      }
    };
    fetchRegionData();
  }, [regionName]);

  return (
    <div style={{ padding: "6rem 2rem" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: "0.9rem 1.9rem",
          fontSize:"20px",
          borderRadius: "8px",
          border: "none",
          background: "#0ea5e9",
          color: "#fff",
          marginBottom: "1.5rem",
          cursor: "pointer",
        }}
      >
        ⬅ Back
      </button>

      <h2 style={{ marginBottom: "1rem" }}>🌎 {regionName} Region</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {countries.map((country) => (
          <div
            key={country.cca3}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "1rem",
              background: "#fff",
              cursor: "pointer",
            }}
            onClick={() => navigate(`/country/${country.name.common}`)}
          >
            <img
              src={country.flags.svg}
              alt={country.name.common}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ marginTop: "0.5rem" }}>{country.name.common}</h3>
            <p>
              <strong>Code:</strong> {country.cca2} / {country.cca3}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegionPage;
