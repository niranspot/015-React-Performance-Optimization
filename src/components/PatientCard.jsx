import React from "react";

function PatientCard({ patient, onClick }) {
  console.log(`PatientCard rendered: ${patient.name}`);

  return (
    <div className="patient-card" onClick={() => onClick(patient.name)}>
      <h4>{patient.name}</h4>
      <p>Age: {patient.age}</p>
      <p>Condition: {patient.disease}</p>
    </div>
  );
}

// React.memo skips re-rendering this component if its props
// are the SAME (shallow comparison) as the previous render.
export default React.memo(PatientCard);