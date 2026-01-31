import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Insurance = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState("LEVEL"); // Steps: LEVEL -> FORM -> LIST
    const [selectedLevel, setSelectedLevel] = useState(null);

    // Form Data
    const [formData, setFormData] = useState({
        name: '', mobile: '', familySize: '', address: '', treatmentHistory: ''
    });

    // 4 LEVELS OF AFFORDABILITY
    const levels = [
        { id: 'FREE', title: "Government / Free", range: "₹0 Cost", color: "#27ae60", desc: "Govt schemes (Ayushman Bharat)" },
        { id: 'ECONOMY', title: "Economy / Budget", range: "₹500 - ₹5,000", color: "#2980b9", desc: "Trust & Charitable Hospitals" },
        { id: 'STANDARD', title: "Standard Private", range: "₹10,000 - ₹50,000", color: "#f39c12", desc: "General Private Wards" },
        { id: 'PREMIUM', title: "Premium / Luxury", range: "₹1 Lakh+", color: "#8e44ad", desc: "Corporate Hospitals / VIP Suites" }
    ];

    // MOCK HOSPITALS (Filtered by Level)
    const allHospitals = [
        { name: "City Govt Hospital", location: "City Center", amount: "₹0 (Full Cover)", type: "FREE" },
        { name: "Rural Primary Center", location: "Village A", amount: "₹0 (Full Cover)", type: "FREE" },
        { name: "Helping Hands Trust", location: "North Zone", amount: "₹2,000 Copay", type: "ECONOMY" },
        { name: "Sunshine General", location: "District HQ", amount: "₹25,000 Limit", type: "STANDARD" },
        { name: "Apollo Main Branch", location: "Hi-Tech City", amount: "₹5 Lakh Cover", type: "PREMIUM" },
        { name: "Yashoda Hospitals", location: "Somajiguda", amount: "₹10 Lakh Cover", type: "PREMIUM" }
    ];

    const handleLevelSelect = (level) => {
        setSelectedLevel(level);
        setStep("FORM");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep("LIST");
    };

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f4f7f6", padding: "20px" }}>
            <button onClick={() => navigate('/dashboard')} style={{ marginBottom: "20px", padding: "10px", cursor: "pointer" }}>⬅ Back</button>
            <h2 style={{ textAlign: "center", color: "#2c3e50" }}>🏥 Health Insurance Portal</h2>

            {/* STEP 1: SELECT LEVEL */}
            {step === "LEVEL" && (
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <h3 style={{ textAlign: "center", marginBottom: "30px" }}>Select Your Affordability Level</h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
                        {levels.map((lvl) => (
                            <div 
                                key={lvl.id} 
                                onClick={() => handleLevelSelect(lvl)}
                                style={{ 
                                    backgroundColor: "white", padding: "30px", borderRadius: "15px", 
                                    cursor: "pointer", borderTop: `8px solid ${lvl.color}`,
                                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)", textAlign: "center",
                                    transition: "transform 0.2s"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                            >
                                <h3 style={{ color: lvl.color }}>{lvl.title}</h3>
                                <h4 style={{ margin: "10px 0" }}>{lvl.range}</h4>
                                <p style={{ color: "#666" }}>{lvl.desc}</p>
                                <button style={{ marginTop: "15px", padding: "8px 20px", backgroundColor: lvl.color, color: "white", border: "none", borderRadius: "20px", cursor: "pointer" }}>Select</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* STEP 2: FORM */}
            {step === "FORM" && (
                <div style={{ maxWidth: "600px", margin: "0 auto", backgroundColor: "white", padding: "30px", borderRadius: "15px" }}>
                    <h3 style={{ textAlign: "center", color: selectedLevel.color }}>Application for {selectedLevel.title}</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={styles.group}><label>Full Name</label><input type="text" onChange={(e)=>setFormData({...formData, name: e.target.value})} required style={styles.input}/></div>
                        <div style={styles.group}><label>Mobile</label><input type="tel" onChange={(e)=>setFormData({...formData, mobile: e.target.value})} required style={styles.input}/></div>
                        <div style={styles.group}><label>Family Size</label><input type="number" onChange={(e)=>setFormData({...formData, familySize: e.target.value})} required style={styles.input}/></div>
                        <div style={styles.group}><label>Address</label><textarea onChange={(e)=>setFormData({...formData, address: e.target.value})} required style={{...styles.input, height: "80px"}}/></div>
                        <button type="submit" style={{...styles.submitBtn, backgroundColor: selectedLevel.color}}>Submit Application</button>
                    </form>
                </div>
            )}

            {/* STEP 3: FILTERED LIST */}
            {step === "LIST" && (
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <h3 style={{ textAlign: "center", marginBottom: "20px" }}>Available Hospitals for You</h3>
                    {allHospitals.filter(h => h.type === selectedLevel.id).map((hospital, index) => (
                        <div key={index} style={{ ...styles.hospitalCard, borderLeft: `5px solid ${selectedLevel.color}` }}>
                            <div>
                                <h3 style={{ margin: 0 }}>{hospital.name}</h3>
                                <p style={{ color: "#777" }}>📍 {hospital.location}</p>
                            </div>
                            <div style={{ textAlign: "right" }}>
                                <span style={{ fontWeight: "bold", color: selectedLevel.color }}>{hospital.amount}</span>
                            </div>
                        </div>
                    ))}
                    <div style={{ textAlign: "center", marginTop: "30px" }}>
                        <button onClick={() => setStep("LEVEL")} style={{ padding: "10px 20px" }}>Start Over</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    group: { marginBottom: "15px" },
    input: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ccc", boxSizing: "border-box" },
    submitBtn: { width: "100%", padding: "15px", color: "white", border: "none", borderRadius: "10px", fontSize: "18px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" },
    hospitalCard: { backgroundColor: "white", padding: "20px", borderRadius: "10px", marginBottom: "15px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }
};

export default Insurance;