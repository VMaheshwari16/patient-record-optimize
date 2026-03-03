import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import PatientCard from "../components/PatientCard";

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(null);

  // For Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 4;

  const inputRef = useRef(null);
  const renderCount = useRef(0);

  renderCount.current++;

  // To Fetch Patients
  const fetchPatients = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setPatients(data);
    setLastRefreshed(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // its for Refresh Button
  const refreshPatients = useCallback(() => {
    fetchPatients();
  }, []);

  // To Select Patient
  const handleSelect = useCallback((patient) => {
    setSelectedPatient(patient);
  }, []);

  // To Filtered Patients
  const filteredPatients = useMemo(() => {
    return patients.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Pagination Logic
  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * patientsPerPage;
    return filteredPatients.slice(
      startIndex,
      startIndex + patientsPerPage
    );
  }, [filteredPatients, currentPage]);

  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  // Scroll
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1>Healthcare Patient Dashboard</h1>


      <div className="top-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={refreshPatients}>Refresh</button>

        <div className="render-count">
          Render Count: {renderCount.current}
        </div>
      </div>


      <div className="summary">
        <h3>Total Patients: {filteredPatients.length}</h3>
        {lastRefreshed && <p>Last Refreshed: {lastRefreshed}</p>}
      </div>


      {selectedPatient && (
        <div className="selected">
          <div className="selected-header">
            <h3>Selected Patient</h3>
            <button
              className="close-btn"
              onClick={() => setSelectedPatient(null)}
            >
              ✖
            </button>
          </div>

          <p><strong>Name:</strong> {selectedPatient.name}</p>
          <p><strong>Email:</strong> {selectedPatient.email}</p>
          <p><strong>Phone:</strong> {selectedPatient.phone}</p>
          <p><strong>Hospital:</strong> {selectedPatient.company.name}</p>
        </div>
      )}


      <div className="card-grid">
        {paginatedPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            search={search}
            handleSelect={handleSelect}
          />
        ))}
      </div>


      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Next
        </button>
      </div>


      <button className="scroll-btn" onClick={scrollToTop}>
        Scroll To Top
      </button>
    </div>
  );
};

export default Dashboard;