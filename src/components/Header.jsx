import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState(location.state?.searchTerm || "");
  const [filterType, setFilterType] = useState(location.state?.filterType || "");

  useEffect(() => {
    setSearchTerm(location.state?.searchTerm || "");
    setFilterType(location.state?.filterType || "");
  }, [location.state]);

  // When input changes, update searchTerm AND navigate with new state
  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    navigate("/", { state: { searchTerm: value, filterType } });
  };

  const handleDropdownChange = (e) => {
    const value = e.target.value;
    setFilterType(value);
    navigate("/", { state: { searchTerm, filterType: value } });
  };

  // Prevent default form submit to avoid page reload (optional)
  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <header
      style={{
        padding: "1rem",
        background: "#282c34",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2
        onClick={() => navigate("/")}
        style={{ cursor: "pointer", fontWeight: "bold", fontSize: "30px" }}
      >
        🌍 Country Explorer
      </h2>

      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: "10px", justifyContent: "center", textAlign: "center" }}
      >
        <input
          type="text"
          placeholder="Search by name, region, or code..."
          value={searchTerm}
          onChange={handleInputChange}  // live search here
          style={{
            outline: "none",
            fontSize: "1.2rem",
            padding: "0.9rem",
            borderRadius: "50px",
            border: "1px solid #ccc",
            width: "350px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "0.5rem 1rem",
            background: "#61dafb",
            border: "none",
            borderRadius: "100px",
            cursor: "pointer",
            fontSize: "1.2rem",
          }}
        >
          Search
        </button>
        <select
          value={filterType}
          onChange={handleDropdownChange}
          style={{
            fontWeight: "bold",
            padding: "0.5rem",
            borderRadius: "5px",
            fontSize: "1.2rem",
          }}
        >
          <option value="">All</option>
          <option value="independent">Independent</option>
          <option value="dependent">Dependent</option>
        </select>
      </form>
    </header>
  );
};

export default Header;
