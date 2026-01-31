import React from 'react';
import { useNavigate } from 'react-router-dom';

const PregnancyCare = () => {
    const navigate = useNavigate();

    return (
        <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", fontFamily: "Arial" }}>
            <button onClick={() => navigate('/dashboard')} style={{ marginBottom: "20px", padding: "10px", cursor: "pointer" }}>⬅ Back</button>
            
            <h1 style={{ color: "#D980FA", textAlign: "center" }}>🤰 Pregnancy Care & Tips</h1>
            
            <div style={{ display: "grid", gap: "20px", marginBottom: "30px" }}>
                <div style={{ backgroundColor: "#FFF0F5", padding: "20px", borderRadius: "15px" }}>
                    <h3>📅 Trimester Guide</h3>
                    <ul>
                        <li><b>1st Trimester:</b> Folic acid, avoid papaya/pineapple.</li>
                        <li><b>2nd Trimester:</b> Iron supplements, baby movement checks.</li>
                        <li><b>3rd Trimester:</b> Hospital bag ready, weekly checkups.</li>
                    </ul>
                </div>

                <div style={{ backgroundColor: "#E6E6FA", padding: "20px", borderRadius: "15px" }}>
                    <h3>🍎 Nutrition Plan</h3>
                    <p>Eat green leafy vegetables, dairy, and nuts. Drink 3-4 liters of water.</p>
                </div>
            </div>
            
            {/* THE CONNECT BUTTON */}
            <div style={{ textAlign: "center", marginTop: "30px" }}>
                <button 
                    onClick={() => navigate('/connect-doctor')} 
                    style={{ 
                        padding: "18px 40px", 
                        backgroundColor: "#D980FA", 
                        color: "white", 
                        border: "none", 
                        borderRadius: "50px", 
                        fontSize: "20px", 
                        fontWeight: "bold",
                        cursor: "pointer",
                        boxShadow: "0 4px 15px rgba(217, 128, 250, 0.4)"
                    }}
                >
                    👩‍⚕️ Connect to Gynecologist
                </button>
            </div>
        </div>
    );
};

export default PregnancyCare;