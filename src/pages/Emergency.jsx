import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Emergency.css";

export default function Emergency() {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [nearestHospital, setNearestHospital] = useState(null);
  const navigate = useNavigate();

  const hospitals = [
    { id: 1, name: "Rural Health Center - Main", distance: "2.5 km", bedsAvailable: 15, ambTime: "5-7 mins" },
    { id: 2, name: "Private Clinic - Health Plus", distance: "1.8 km", bedsAvailable: 0, ambTime: "3-5 mins" },
    { id: 3, name: "District Hospital", distance: "8 km", bedsAvailable: 45, ambTime: "12-15 mins" },
    { id: 4, name: "Community Health Center", distance: "3.2 km", bedsAvailable: 8, ambTime: "6-8 mins" },
  ];

  const activateEmergency = () => {
    setEmergencyActive(true);
    const hospitalsWithBeds = hospitals.filter((h) => h.bedsAvailable > 0);
    const nearest = hospitalsWithBeds.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))[0];
    setNearestHospital(nearest);
    alert(`🚑 EMERGENCY ACTIVATED\n\n✅ Ambulance dispatched: ${nearest.name}\n⏱️ ETA: ${nearest.ambTime}\n📍 Distance: ${nearest.distance}\n📞 Emergency: 108`);
  };

  const cancelEmergency = () => {
    setEmergencyActive(false);
    setNearestHospital(null);
  };

  return (
    <div className="emergency">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>← Back</button>
      <div className="container">
        <h1>🚨 Emergency Services</h1>
        {!emergencyActive ? (
          <div className="emergency-setup">
            <h2>⚠️ Emergency Response System</h2>
            <button className="emergency-btn-large" onClick={activateEmergency}>🚑 CALL AMBULANCE (108)</button>
            <div className="quick-contact">
              <button className="quick-btn" onClick={() => alert("Calling 100...")}>🚨 Police (100)</button>
              <button className="quick-btn" onClick={() => alert("Calling 102...")}>🏥 Ambulance (102)</button>
              <button className="quick-btn" onClick={() => alert("Calling 108...")}>🚑 Disaster (108)</button>
            </div>
          </div>
        ) : (
          <div className="emergency-active">
            <h2>🚨 EMERGENCY ACTIVE</h2>
            {nearestHospital && (
              <div className="hospital-info-box">
                <p><strong>Hospital:</strong> {nearestHospital.name}</p>
                <p><strong>Distance:</strong> {nearestHospital.distance}</p>
                <p><strong>ETA:</strong> {nearestHospital.ambTime}</p>
              </div>
            )}
            <button className="cancel-btn" onClick={cancelEmergency}>Cancel Emergency</button>
          </div>
        )}
      </div>
    </div>
  );
}
