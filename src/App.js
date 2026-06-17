import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import "./App.css";
import Nav from "./components/Nav"

// Only Patients and Doctors are lazy loaded — Dashboard loads normally
const Patients = lazy(() => import("./pages/Patients"));
const Doctors = lazy(() => import("./pages/Doctors"));

function App() {
  return (
    <>
      <Nav></Nav>
      <div className="page-container">
        <Suspense fallback={<p>Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

export default App;