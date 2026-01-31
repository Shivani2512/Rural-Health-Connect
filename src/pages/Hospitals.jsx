import React from 'react'; // Cleaned up unused imports
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for missing marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const Hospitals = () => {
    const navigate = useNavigate();
    
    // Default location (e.g., Hyderabad Center)
    const center = [17.3850, 78.4867];

    const hospitalsData = [
        { id: 1, name: "City Civil Hospital", lat: 17.3850, lng: 78.4867, type: "Govt", distance: "0.8 km" },
        { id: 2, name: "Sunrise Private Care", lat: 17.3950, lng: 78.4967, type: "Private", distance: "2.1 km" },
        { id: 3, name: "Emergency Trauma Center", lat: 17.3750, lng: 78.4767, type: "Emergency", distance: "1.5 km" },
    ];

    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: 'Arial' }}>
            {/* Header */}
            <div style={styles.header}>
                <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>⬅ Back</button>
                <h3 style={{ margin: 0 }}>📍 Nearby Hospitals</h3>
                <div style={{ width: '60px' }}></div> {/* Spacer */}
            </div>

            {/* Map Section */}
            <div style={{ flex: 1, zIndex: 1 }}>
                <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    
                    {/* User Marker */}
                    <Marker position={center}>
                        <Popup><b>You are here</b></Popup>
                    </Marker>

                    {/* Hospital Markers */}
                    {hospitalsData.map((h) => (
                        <Marker key={h.id} position={[h.lat, h.lng]}>
                            <Popup>
                                <b>{h.name}</b><br/>
                                {h.type} Service<br/>
                                <button style={styles.popupBtn}>Get Directions</button>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            {/* Bottom List View */}
            <div style={styles.listView}>
                <h4 style={{ marginBottom: '15px', color: '#555' }}>Available Facilities Near You</h4>
                {hospitalsData.map(h => (
                    <div key={h.id} style={styles.hospitalItem}>
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{h.name}</div>
                            <div style={{ fontSize: '13px', color: '#888' }}>{h.distance} • {h.type} Facility</div>
                        </div>
                        <button style={styles.callBtn}>Call</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    header: { padding: "15px", backgroundColor: "#2c3e50", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" },
    backBtn: { background: "none", border: "1px solid white", color: "white", padding: "5px 12px", borderRadius: "5px", cursor: "pointer" },
    popupBtn: { marginTop: "5px", cursor: "pointer", backgroundColor: '#3498db', color: 'white', border: 'none', padding: '5px', borderRadius: '3px' },
    listView: { height: "35%", overflowY: "auto", backgroundColor: "white", padding: "20px", boxShadow: "0 -4px 10px rgba(0,0,0,0.1)", zIndex: 10 },
    hospitalItem: { padding: "15px 0", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: 'center' },
    callBtn: { backgroundColor: "#4ECDC4", color: "white", border: "none", padding: "8px 20px", borderRadius: "20px", cursor: "pointer", fontWeight: 'bold' }
};

export default Hospitals;