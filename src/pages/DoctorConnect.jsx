import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorConnect.css";

export default function DoctorConnect() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I help you today?" },
  ]);
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyDoctors, setNearbyDoctors] = useState([]);
  const navigate = useNavigate();

  const allDoctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialty: "General Medicine",
      rating: 4.8,
      experience: "12 years",
      available: true,
      consultationFee: "₹200",
      responseTime: "2-3 mins",
      hospital: "City Hospital",
      location: "Hyderabad",
      lat: 17.385044,
      lng: 78.486671,
      address: "123 Medical Street, Hyderabad 500001",
      phone: "040-1234-5678"
    },
    {
      id: 2,
      name: "Dr. Priya Singh",
      specialty: "Pediatrics",
      rating: 4.9,
      experience: "10 years",
      available: true,
      consultationFee: "₹150",
      responseTime: "5 mins",
      hospital: "City Hospital",
      location: "Hyderabad",
      lat: 17.385044,
      lng: 78.486671,
      address: "123 Medical Street, Hyderabad 500001",
      phone: "040-1234-5678"
    },
    {
      id: 3,
      name: "Dr. Amit Patel",
      specialty: "Emergency Medicine",
      rating: 4.7,
      experience: "15 years",
      available: false,
      consultationFee: "₹300",
      responseTime: "Available after 6 PM",
      hospital: "Rural Health Center",
      location: "Warangal",
      lat: 17.968901,
      lng: 79.594055,
      address: "456 Health Road, Warangal 506001",
      phone: "08712-456-789"
    },
    {
      id: 4,
      name: "Dr. Meera Gupta",
      specialty: "General Medicine",
      rating: 4.6,
      experience: "8 years",
      available: true,
      consultationFee: "₹180",
      responseTime: "3-4 mins",
      hospital: "Rural Health Center",
      location: "Warangal",
      lat: 17.968901,
      lng: 79.594055,
      address: "456 Health Road, Warangal 506001",
      phone: "08712-456-789"
    },
    {
      id: 5,
      name: "Dr. Suresh Kumar",
      specialty: "Cardiology",
      rating: 4.9,
      experience: "18 years",
      available: true,
      consultationFee: "₹250",
      responseTime: "1-2 mins",
      hospital: "Vijayawada Medical Complex",
      location: "Vijayawada",
      lat: 16.5062,
      lng: 80.6480,
      address: "321 Doctor Lane, Vijayawada 520002",
      phone: "0866-789-0123"
    },
    {
      id: 6,
      name: "Dr. Arjun Patel",
      specialty: "General Medicine",
      rating: 4.7,
      experience: "11 years",
      available: true,
      consultationFee: "₹170",
      responseTime: "4-5 mins",
      hospital: "Rural Clinic Khammam",
      location: "Khammam",
      lat: 17.2687,
      lng: 79.1339,
      address: "654 Health Park, Khammam 507001",
      phone: "08742-234-567"
    }
  ];

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Get nearby doctors based on user location (within 50km radius)
  const getNearbyDoctors = (userLat, userLng) => {
    const RADIUS_KM = 50; // Only show doctors within 50km
    const doctorsWithDistance = allDoctors.map((doctor) => ({
      ...doctor,
      distance: calculateDistance(userLat, userLng, doctor.lat, doctor.lng)
    }));
    
    // Filter by radius and sort by distance
    return doctorsWithDistance
      .filter(doctor => doctor.distance <= RADIUS_KM)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 6); // Show top 6 closest doctors
  };

  useEffect(() => {
    const storedLocation = localStorage.getItem("userLocation");
    if (storedLocation) {
      const location = JSON.parse(storedLocation);
      setUserLocation(location);
      const nearby = getNearbyDoctors(location.latitude, location.longitude);
      setNearbyDoctors(nearby);
    } else {
      // Use default Hyderabad location if no stored location
      setNearbyDoctors(allDoctors);
    }
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;

    const newMessages = [...messages, { sender: "user", text: message }];
    setMessages(newMessages);
    setMessage("");

    // Simulate doctor response
    setTimeout(() => {
      const responses = [
        "I understand your concern. Can you provide more details?",
        "Based on your symptoms, I recommend rest and monitoring.",
        "This might need further examination. Please visit a clinic if symptoms persist.",
        "Take these medicines and follow the care tips. Feel better soon!",
        "If symptoms worsen, please call an ambulance.",
      ];
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [...prev, { sender: "doctor", text: randomResponse }]);
    }, 1000);
  };

  return (
    <div className="doctor-connect">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <div className="container">
        <h1>👨‍⚕️ Connect with Doctor</h1>
        <p>Get instant medical guidance from experienced doctors near you</p>
        {userLocation && (
          <p className="location-info">📍 Searching doctors near your location</p>
        )}

        {!selectedDoctor ? (
          <div className="doctors-list">
            <h2>Nearby Doctors ({nearbyDoctors.length})</h2>
            {nearbyDoctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <p className="specialty">{doctor.specialty}</p>
                  <p className="hospital">🏥 {doctor.hospital}</p>
                  <p className="location">📍 {doctor.location}</p>
                  {doctor.distance && (
                    <p className="distance">
                      <strong>{doctor.distance.toFixed(1)} km away</strong>
                    </p>
                  )}
                  <p className="experience">Experience: {doctor.experience}</p>
                  <div className="rating">
                    {"⭐".repeat(Math.floor(doctor.rating))}{" "}
                    <span>{doctor.rating}</span>
                  </div>
                  <p className="fee">
                    Consultation: <strong>{doctor.consultationFee}</strong>
                  </p>
                  <p
                    className={`response-time ${doctor.available ? "available" : "unavailable"}`}
                  >
                    {doctor.responseTime}
                  </p>
                </div>
                <button
                  className={`connect-btn ${!doctor.available ? "disabled" : ""}`}
                  onClick={() => {
                    if (doctor.available) {
                      setSelectedDoctor(doctor);
                      setChatOpen(true);
                    }
                  }}
                  disabled={!doctor.available}
                >
                  {doctor.available ? "Connect Now" : "Not Available"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="chat-container">
            <div className="doctor-header">
              <h2>{selectedDoctor.name}</h2>
              <p>{selectedDoctor.specialty}</p>
              <p className="hospital-info">🏥 {selectedDoctor.hospital}</p>
              <p className="hospital-info">📞 {selectedDoctor.phone}</p>
              <button
                className="close-chat"
                onClick={() => {
                  setSelectedDoctor(null);
                  setChatOpen(false);
                  setMessages([{ sender: "bot", text: "Hello! How can I help you today?" }]);
                }}
              >
                × Close
              </button>
            </div>

            <div className="chat-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  <div className="message-bubble">{msg.text}</div>
                </div>
              ))}
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="Type your question..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              />
              <button onClick={sendMessage}>Send</button>
            </div>

            <div className="consultation-options">
              <button className="call-btn">📞 Call Doctor</button>
              <button className="video-btn">📹 Video Call</button>
              <button className="prescription-btn">💊 Get Prescription</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
