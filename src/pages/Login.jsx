import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState(null);
    const [step, setStep] = useState("INPUT_PHONE");
    const navigate = useNavigate();

    // --- DEMO OTP LOGIC ---
    const sendOtp = () => {
        if (!name.trim()) { alert("Please enter your name"); return; }
        if (phone.length < 10) { alert("Please enter valid number"); return; }
        const randomCode = Math.floor(100000 + Math.random() * 900000);
        setGeneratedOtp(randomCode.toString());
        alert(`🔔 Message for ${name}:\n\nYour OTP is: ${randomCode}`);
        setStep("INPUT_OTP");
    };

    const verifyOtp = () => {
        if (otp === generatedOtp) {
            localStorage.setItem("userName", name);
            localStorage.setItem("userPhone", phone);
            alert("✅ Login Successful!");
            navigate('/dashboard'); 
        } else {
            alert("❌ Wrong OTP");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.overlay}></div>
            <div style={styles.card}>
                {/* NEW LOGO HERE (Stethoscope/Heart) */}
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/2966/2966327.png" 
                    alt="Medical Logo" 
                    style={styles.logo} 
                />
                
                <h2 style={styles.title}>Rural Health Connect</h2>
                <p style={styles.subtitle}>Instant Medical Access</p>

                {step === "INPUT_PHONE" ? (
                    <>
                        <input type="text" placeholder="👤 Full Name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input}/>
                        <input type="tel" placeholder="📞 Mobile Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={styles.input}/>
                        <button onClick={sendOtp} style={styles.button}>GET OTP</button>
                    </>
                ) : (
                    <>
                        <p style={{marginBottom: "15px"}}>OTP sent to {phone}</p>
                        <input type="text" placeholder="🔢 Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} style={styles.input}/>
                        <button onClick={verifyOtp} style={{...styles.button, backgroundColor: "#27ae60"}}>LOGIN NOW</button>
                    </>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: "100vh", width: "100vw",
        backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=80')",
        backgroundSize: "cover", backgroundPosition: "center",
        display: "flex", justifyContent: "center", alignItems: "center", position: "relative"
    },
    overlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)" },
    card: { position: "relative", backgroundColor: "white", padding: "40px", borderRadius: "20px", width: "90%", maxWidth: "400px", textAlign: "center" },
    logo: { width: "80px", marginBottom: "20px" },
    title: { color: "#2c3e50", fontSize: "24px", marginBottom: "5px" },
    subtitle: { color: "#666", marginBottom: "30px" },
    input: { width: "100%", padding: "15px", marginBottom: "15px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "16px" },
    button: { width: "100%", padding: "15px", backgroundColor: "#3498db", color: "white", border: "none", borderRadius: "10px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }
};

export default Login;