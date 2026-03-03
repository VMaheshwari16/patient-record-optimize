import React from "react";

const highlightText = (text, search) => {
  if (!search) return text;

  const regex = new RegExp(`(${search})`, "gi");
  return text.split(regex).map((part, index) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <span key={index} className="highlight">{part}</span>
    ) : (
      part
    )
  );
};

const PatientCard = ({ patient, handleSelect, search }) => {
  console.log("Child Rendered");

  return (
    <div className="card">
      <h3>{highlightText(patient.name, search)}</h3>
      <p>Email: {highlightText(patient.email, search)}</p>
      <p>Phone: {patient.phone}</p>
      <p>Hospital: {patient.company.name}</p>

      <button onClick={() => handleSelect(patient)}>
        Select Patient
      </button>
    </div>
  );
};

export default React.memo(PatientCard);