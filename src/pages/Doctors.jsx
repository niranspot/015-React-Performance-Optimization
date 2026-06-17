import React from "react";
import doctorsData from "../data/doctorsData";

function Doctors() {
  console.log("Doctors component rendered");

  return (
    <div className="doctors-page">
      <h2>Doctors</h2>
      <div className="doctor-list">
        {doctorsData.map((doc) => (
          <div className="doctor-card" key={doc.id}>
            <h4>{doc.name}</h4>
            <p>{doc.specialty}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;