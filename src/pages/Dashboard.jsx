import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const userName = localStorage.getItem("userName") || "User";

    // --- LOGOUT FUNCTION ---
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            localStorage.clear();
            navigate('/');
        }
    };

    // --- EMERGENCY CALL ---
    const handleEmergencyCall = (e) => {
        e.stopPropagation(); // Prevents opening the page
        window.location.href = "tel:108"; // Dials 108
    };

    // --- MENU ITEMS (ORDERED 1-6) ---
    const menuItems = [
        // 1. Symptom Checker
        { 
            title: "Symptom Checker", 
            path: "/symptom-checker", 
            color: "#1A535C", 
            desc: "Check your symptoms instantly",
            img: "https://images.unsplash.com/photo-1576091160550-217358c7e618?auto=format&fit=crop&w=600&q=80" 
        },
        // 2. Talk to Doctor
        { 
            title: "Talk to Doctor", 
            path: "/connect-doctor", 
            color: "#4A90E2", 
            desc: "Chat or Call Specialists",
            img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" 
        },
        // 3. Emergency (Red Card)
        { 
            title: "Emergency (108)", 
            path: "/emergency", 
            color: "#FF6B6B", 
            isEmergency: true,
            desc: "Immediate Ambulance Help",
            img: "https://images.unsplash.com/photo-1612301986423-92f7e770f38b?auto=format&fit=crop&w=600&q=80" 
        },
        // 4. Nearby Hospitals
        { 
            title: "Nearby Hospitals", 
            path: "/hospitals", 
            color: "#4ECDC4", 
            desc: "Find locations near you",
            img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80" 
        },
        // 5. Insurance (Amount Wise)
        { 
            title: "Health Insurance", 
            path: "/insurance", 
            color: "#F7B731", 
            desc: "Apply & View Coverage",
            img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80" 
        },
        // 6. Pregnancy Care
        { 
            title: "Pregnancy Care", 
            path: "/pregnancy-care", 
            color: "#D980FA", 
            desc: "Maternal Health & Tips",
            img: "https://images.unsplash.com/photo-1537673156864-5d2c72de7824?auto=format&fit=crop&w=600&q=80" 
        },
    ];

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f0f2f5", paddingBottom: "40px" }}>
            
            {/* --- HEADER --- */}
            <div style={styles.header}>
                <div>
                    <h2 style={{ margin: 0 }}>🏥 Rural Health Connect</h2>
                    <span style={{ fontSize: "14px", opacity: 0.9 }}>Welcome, {userName}</span>
                </div>
                <button onClick={handleLogout} style={styles.logoutBtn}>Logout ➡</button>
            </div>

            {/* --- GRID CONTENT --- */}
            <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
                <h3 style={{ color: "#333", marginBottom: "20px" }}>Select a Service:</h3>
                
                <div style={styles.grid}>
                    {menuItems.map((item, index) => (
                        <div 
                            key={index}
                            onClick={() => navigate(item.path)}
                            style={styles.card}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-5px)";
                                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                            }}
                        >
                            {/* Image */}
                            <div style={{ height: "160px", backgroundImage: `url(${item.img})`, backgroundSize: "cover", backgroundPosition: "center" }}></div>
                            
                            {/* Content */}
                            <div style={{ padding: "20px", flex: 1, backgroundColor: "white", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <div>
                                    <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{item.title}</h3>
                                    <p style={{ margin: 0, color: "#777", fontSize: "14px" }}>{item.desc}</p>
                                </div>

                                {item.isEmergency ? (
                                    <button onClick={handleEmergencyCall} style={styles.emergencyBtn}>
                                        📞 CALL 108 NOW
                                    </button>
                                ) : (
                                    <span style={{ color: item.color, fontWeight: "bold", marginTop: "15px", fontSize: "14px" }}>
                                        Open ➔
                                    </span>
                                )}
                            </div>
                            {/* Color Strip */}
                            <div style={{ height: "5px", backgroundColor: item.color }}></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const styles = {
    header: { backgroundColor: "#2c3e50", padding: "15px 30px", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.2)" },
    logoutBtn: { backgroundColor: "#e74c3c", color: "white", border: "none", padding: "8px 16px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "25px" },
    card: { backgroundColor: "white", borderRadius: "15px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", cursor: "pointer", transition: "transform 0.3s, box-shadow 0.3s", display: "flex", flexDirection: "column", height: "300px" },
    emergencyBtn: { width: "100%", marginTop: "15px", padding: "10px", backgroundColor: "#ff4444", color: "white", border: "none", borderRadius: "50px", fontWeight: "bold", cursor: "pointer", animation: "pulse 2s infinite" }
};

// Animation Style
const styleSheet = document.createElement("style");
styleSheet.innerText = `@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }`;
document.head.appendChild(styleSheet);

export default Dashboard;