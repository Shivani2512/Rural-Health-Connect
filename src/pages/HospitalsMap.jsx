import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Hospitals.css";
import { hospitals as allHospitals, getGoogleMapsLink, getOpenStreetMapLink, getWhatsAppLink } from "../data/hospitalsData";

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const getNearbyHospitals = (userLat, userLng) => {
  const RADIUS_KM = 50; // Only show hospitals within 50km
  const hospitalsWithDistance = allHospitals.map((hospital) => ({
    ...hospital,
    distance: calculateDistance(userLat, userLng, hospital.lat, hospital.lng)
  }));
  // Filter by radius and sort by distance
  return hospitalsWithDistance
    .filter(hospital => hospital.distance <= RADIUS_KM)
    .sort((a, b) => a.distance - b.distance);
};

export default function HospitalsMap() {
  const storedLocation = (() => {
    try {
      const s = localStorage.getItem("userLocation");
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  })();

  const [userLocation] = useState(
    storedLocation ? { latitude: storedLocation.latitude, longitude: storedLocation.longitude } : null
  );

  const [hospitals] = useState(
    userLocation ? getNearbyHospitals(userLocation.latitude, userLocation.longitude) : allHospitals
  );
  const [selectedHospital, setSelectedHospital] = useState(null);
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const routeLayerRef = useRef(null);

  // Compute alternative hospital as derived state (no setState in effect)
  const alternative = useMemo(() => {
    if (!selectedHospital || selectedHospital.bedsAvailable || !userLocation) {
      return null;
    }
    const alternatives = allHospitals
      .filter(h => h.id !== selectedHospital.id)
      .map(h => ({ ...h, distance: calculateDistance(userLocation.latitude, userLocation.longitude, h.lat, h.lng) }))
      .sort((a, b) => a.distance - b.distance);
    return alternatives.length ? alternatives[0] : null;
  }, [selectedHospital, userLocation]);

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map('map', { zoomControl: true }).setView([17.385044, 78.486671], 7);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapRef.current);
      markersLayerRef.current = L.layerGroup().addTo(mapRef.current);
      routeLayerRef.current = L.layerGroup().addTo(mapRef.current);
    }

    // clear markers
    markersLayerRef.current.clearLayers();
    routeLayerRef.current.clearLayers();

    // add hospital markers
    hospitals.forEach(h => {
      const marker = L.marker([h.lat, h.lng]).bindPopup(`<strong>${h.name}</strong><br/>${h.address}`);
      markersLayerRef.current.addLayer(marker);
    });

    // add user marker
    if (userLocation) {
      const um = L.circleMarker([userLocation.latitude, userLocation.longitude], { radius: 8, color: '#ff5722' }).bindPopup('You are here');
      markersLayerRef.current.addLayer(um);
      mapRef.current.setView([userLocation.latitude, userLocation.longitude], 12);
    }
  }, [hospitals, userLocation]);

  // draw route when selectedHospital changes
  useEffect(() => {
    if (!selectedHospital) return;
    routeLayerRef.current.clearLayers();
    if (userLocation) {
      const latlngs = [[userLocation.latitude, userLocation.longitude], [selectedHospital.lat, selectedHospital.lng]];
      const poly = L.polyline(latlngs, { color: selectedHospital.bedsAvailable ? 'green' : 'red' }).addTo(routeLayerRef.current);
      mapRef.current.fitBounds(poly.getBounds(), { padding: [50, 50] });
    }
  }, [selectedHospital, userLocation]);

  return (
    <div className="hospitals-container">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <div className="hospitals-header">
        <h1>🏥 Nearby Hospitals & Clinics</h1>
        <p>Find healthcare facilities near your location</p>
        <p className="location-info">📍 Only showing hospitals within 50km of your location</p>
      </div>

      <div className="hospitals-grid">
        {hospitals.length > 0 ? (
          hospitals.map((hospital) => (
            <div key={hospital.id} className="hospital-card">
              <div className="hospital-card-header">
                <h3>{hospital.name}</h3>
                {hospital.distance && (
                  <span className="distance-badge">{hospital.distance.toFixed(1)} km away</span>
                )}
              </div>

              <div className="hospital-details">
                <p className="location-info">📍 {hospital.address}</p>
                <p className="phone-info">📞 {hospital.phone}</p>
                
                <div className="rating-section">
                  <span className="rating">
                    {"⭐".repeat(Math.floor(hospital.rating))} {hospital.rating}
                  </span>
                </div>

                <div className="status-badges">
                  <span className={`badge ${hospital.bedsAvailable ? "available" : "unavailable"}`}>
                    {hospital.bedsAvailable ? "✓ Beds Available" : "✗ No Beds"}
                  </span>
                  <span className={`badge ${hospital.doctorAvailable ? "available" : "unavailable"}`}>
                    {hospital.doctorAvailable ? "✓ Doctors Available" : "✗ No Doctors"}
                  </span>
                </div>

                <div className="services">
                  <p className="services-label">Services:</p>
                  <div className="services-list">
                    {hospital.services.map((service, idx) => (
                      <span key={idx} className="service-tag">{service}</span>
                    ))}
                  </div>
                </div>

                <div className="doctors-list">
                  <p className="doctors-label">👨‍⚕️ Doctors in this Hospital:</p>
                  <ul>
                    {hospital.doctors.map((doctor, idx) => (
                      <li key={idx}>{doctor}</li>
                    ))}
                  </ul>
                </div>

                <div className="hospital-actions">
                  <button className="btn-primary" onClick={() => setSelectedHospital(hospital)}>
                    View Details
                  </button>
                  <a href={`tel:${hospital.phone}`} className="btn-secondary">
                    📞 Call
                  </a>
                  <a 
                    href={getGoogleMapsLink(hospital)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    🗺️ Maps
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-hospitals-message">
            <p>❌ No hospitals found within 50km of your location</p>
            <p>Please check your location permission or try moving to an area with healthcare facilities</p>
          </div>
        )}
      </div>

      <div id="map" style={{ height: 350, marginBottom: 20, borderRadius: 12, overflow: 'hidden' }}></div>

      {selectedHospital && (
        <div className="modal-overlay" onClick={() => setSelectedHospital(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedHospital(null)}>×</button>
            
            <div className="modal-header">
              <h2>{selectedHospital.name}</h2>
              {selectedHospital.distance && (
                <p className="distance-info">{selectedHospital.distance.toFixed(1)} km away</p>
              )}
            </div>

            <div className="modal-body">
              <div className="info-section">
                <h4>Address</h4>
                <p>{selectedHospital.address}</p>
              </div>

              <div className="info-section">
                <h4>Contact</h4>
                <p>📞 {selectedHospital.phone}</p>
              </div>

              <div className="info-section">
                <h4>Available Doctors</h4>
                <ul>
                  {selectedHospital.doctors.map((doctor, idx) => (
                    <li key={idx}>{doctor}</li>
                  ))}
                </ul>
              </div>

              <div className="info-section">
                <h4>Services Offered</h4>
                <div className="services-list">
                  {selectedHospital.services.map((service, idx) => (
                    <span key={idx} className="service-tag">{service}</span>
                  ))}
                </div>
              </div>

              <div className="info-section">
                <h4>Facilities Status</h4>
                <p>Beds Available: {selectedHospital.bedsAvailable ? "✓ Yes" : "✗ No"}</p>
                <p>Doctors Available: {selectedHospital.doctorAvailable ? "✓ Yes" : "✗ No"}</p>
                <p>Rating: {selectedHospital.rating}/5 ⭐</p>
              </div>

              <div className="modal-actions">
                <a href={`tel:${selectedHospital.phone}`} className="btn-primary">
                  📞 Call Now
                </a>
                <a 
                  href={getGoogleMapsLink(selectedHospital)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  🗺️ Google Maps
                </a>
                <a 
                  href={getOpenStreetMapLink(selectedHospital)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  🗺️ OSM Map
                </a>
                {(!selectedHospital.bedsAvailable || selectedHospital.bedsAvailable === false) && alternative && (
                  <button className="btn-secondary" onClick={() => setSelectedHospital(alternative)}>
                    🚨 Suggest Alternative: {alternative.name} ({alternative.distance.toFixed(1)} km)
                  </button>
                )}
                {alternative && (
                  <a href={getWhatsAppLink(alternative.phone)} target="_blank" rel="noopener noreferrer" className="btn-secondary">💬 WhatsApp Alternative</a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
