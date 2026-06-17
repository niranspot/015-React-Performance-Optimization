import React, { useState, useMemo, useCallback } from "react";
import PatientCard from "../components/PatientCard";
import patientsData from "../data/patientsData";

function Patients() {
  const [search, setSearch] = useState("");

  console.log("Patients component rendered");

  const filteredPatients = useMemo(() => {
    console.log("Filtering patients...");
    return patientsData.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleCardClick = useCallback((name) => {
    alert(`You clicked on ${name}`);
  }, []);

  return (
    <div className="patients-page">
      <h2>Patients</h2>
      <input
        type="text"
        placeholder="Search patient by name..."
        value={search}
        onChange={handleSearch}
        className="search-input"
      />
      <div className="patient-list">
        {filteredPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  );
}

export default Patients;