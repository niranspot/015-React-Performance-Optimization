import React, { useMemo } from "react";
import patientsData from "../data/patientsData";
import doctorsData from "../data/doctorsData";

function Dashboard() {
  console.log("Dashboard component rendered");

  const stats = useMemo(() => {
    console.log("Calculating dashboard stats...");
    return {
      totalPatients: patientsData.length,
      totalDoctors: doctorsData.length,
    };
  }, []);

  return (
    <div className="dashboard-page">
      <h2>Dashboard</h2>
      <div className="stats-container">
        <div className="stat-box">
          <h3>{stats.totalPatients}</h3>
          <p>Total Patients</p>
        </div>
        <div className="stat-box">
          <h3>{stats.totalDoctors}</h3>
          <p>Total Doctors</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;