// src/pages/CountryDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const CountryDetails = () => {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/name/${name}?fullText=true`
        );
        const data = res.data[0];
        setCountry(data);

        // Fetch border countries
        if (data.borders && data.borders.length > 0) {
          const borderRes = await axios.get(
            `https://restcountries.com/v3.1/alpha?codes=${data.borders.join(",")}`
          );
          setBorderCountries(borderRes.data);
        } else {
          setBorderCountries([]);
        }
      } catch (error) {
        console.error("Error fetching country details:", error);
      }
    };
    fetchCountry();
    window.scrollTo(0, 0); // scroll to top on new country load
  }, [name]);

  if (!country)
    return <p style={{ textAlign: "center" }}>Loading country details...</p>;

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      {/* 🔹 Top Section: Image Left + Info Right */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "2rem",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Left: Flag */}
        <div style={{ flex: "1 1 40%", textAlign: "center" }}>
          <img
            src={country.flags.svg}
            alt={country.name.common}
            style={{
              width: "100%",
              maxWidth: "500px",
              height: "auto",
              borderRadius: "10px",
            }}
          />
        </div>

        {/* Right: Info */}
        <div style={{ flex: "1 1 50%", fontSize: "1.1rem", color: "#333" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            {country.name.common}
          </h2>
          <p>
            <strong>Code:</strong> {country.cca2} / {country.cca3}
          </p>
          <p>
            <strong>Region:</strong> {country.region}
          </p>
          <p>
            <strong>Independent:</strong>{" "}
            {country.independent ? "Yes" : "No"}
          </p>

          {/* Close Button */}
          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: "2rem",
              padding: "0.8rem 1.5rem",
              background: "#ff4d4d",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Close
          </button>
        </div>
      </div>

      {/* 🔹 Border Countries Section */}
      <div>
        <h3
          style={{
            fontSize: "1.8rem",
            marginBottom: "1rem",
            textAlign: "center",
          }}
        >
          🌐 Border Countries
        </h3>

        {borderCountries.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {borderCountries.map((border) => (
              <div
                key={border.cca3}
                onClick={() =>
                  navigate(`/country/${encodeURIComponent(border.name.common)}`)
                }
                style={{
                  cursor: "pointer",
                  background: "#fff",
                  borderRadius: "10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  overflow: "hidden",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0,0,0,0.1)";
                }}
              >
                <img
                  src={border.flags.svg}
                  alt={border.name.common}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                  }}
                />
                <div style={{ padding: "1rem", textAlign: "center" }}>
                  <h4
                    style={{
                      margin: 0,
                      fontSize: "1.2rem",
                      fontWeight: "600",
                      color: "#333",
                    }}
                  >
                    {border.name.common}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#666" }}>
            No border countries found.
          </p>
        )}
      </div>
    </div>
  );
};

export default CountryDetails;
