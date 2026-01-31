import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SymptomChecker from "./pages/SymptomChecker.jsx";
import DoctorConnect from "./pages/DoctorConnect.jsx";
import Hospitals from "./pages/Hospitals.jsx";
import HospitalsMap from "./pages/HospitalsMap.jsx";
import Emergency from "./pages/Emergency.jsx";
import Insurance from "./pages/Insurance.jsx";
import PregnancyCare from "./pages/PregnancyCare.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/symptom-checker" element={<SymptomChecker />} />
      <Route path="/connect-doctor" element={<DoctorConnect />} />
      <Route path="/hospitals" element={<Hospitals />} />
      <Route path="/hospitals-map" element={<HospitalsMap />} />
      <Route path="/emergency" element={<Emergency />} />
      <Route path="/insurance" element={<Insurance />} />
      <Route path="/pregnancy-care" element={<PregnancyCare />} />

      <Route path="*" element={<h2>404 Page Not Found</h2>} />
    </Routes>
  );
}
