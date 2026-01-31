import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SymptomChecker.css";

export default function SymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [advice, setAdvice] = useState(null);
  const [severity, setSeverity] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const commonSymptoms = [
    // Respiratory (8)
    "Cough",
    "Sore Throat",
    "Runny Nose",
    "Nasal Congestion",
    "Sneezing",
    "Wheezing",
    "Shortness of Breath",
    "Persistent Cough",
    
    // Fever & Chills (3)
    "Fever",
    "Chills",
    "Night Sweats",
    
    // Pain & Aches (7)
    "Headache",
    "Body Ache",
    "Muscle Pain",
    "Joint Pain",
    "Back Pain",
    "Chest Pain",
    "Throat Pain",
    
    // Digestive (9)
    "Stomach Pain",
    "Nausea",
    "Vomiting",
    "Diarrhea",
    "Constipation",
    "Loss of Appetite",
    "Abdominal Bloating",
    "Indigestion",
    "Heartburn",
    
    // Eyes & Ears (5)
    "Sore Eyes",
    "Itchy Eyes",
    "Ear Pain",
    "Hearing Loss",
    "Tinnitus",
    
    // Skin (7)
    "Rash",
    "Itching",
    "Acne",
    "Redness",
    "Hives",
    "Dry Skin",
    "Eczema",
    
    // Neurological (6)
    "Dizziness",
    "Trembling",
    "Numbness",
    "Tingling",
    "Memory Loss",
    "Confusion",
    
    // General (8)
    "Weakness",
    "Fatigue",
    "Tiredness",
    "Insomnia",
    "Anxiety",
    "Stress",
    "Sweating",
    "Chilliness",
    
    // Mouth & Throat (4)
    "Mouth Ulcers",
    "Bad Breath",
    "Toothache",
    "Gum Pain",
    
    // Urinary (3)
    "Frequent Urination",
    "Burning While Urination",
    "Bloody Urine",
    
    // Other Common (5)
    "Swollen Lymph Nodes",
    "Hair Loss",
    "Weight Loss",
    "Weight Gain",
    "Fainting",
  ];

  const symptomDatabase = {
    // Cold & Flu
    "Fever,Cough": {
      severity: "moderate",
      advice: "You likely have common cold or flu. Rest, drink warm fluids, and monitor your temperature.",
      care: ["Rest 7-10 days", "Drink warm water, herbal tea", "Take paracetamol if fever > 101°F", "Use humidifier"],
      doctor: "See doctor if fever persists > 3 days or worsens",
    },
    "Fever,Cough,Sore Throat": {
      severity: "moderate",
      advice: "Classic flu symptoms. You may have influenza.",
      care: ["Bed rest", "Warm liquids", "Gargle with salt water", "Avoid close contact"],
      doctor: "Consult doctor for antivirals if within 48 hours of symptoms",
    },
    "Cough,Sore Throat,Sneezing": {
      severity: "mild",
      advice: "Looks like a mild upper respiratory infection.",
      care: ["Use honey for cough", "Throat lozenges", "Drink herbal tea", "Avoid irritants"],
      doctor: "Monitor; see doctor if worsens after 5 days",
    },
    // Digestive Issues
    "Stomach Pain,Nausea,Diarrhea": {
      severity: "moderate",
      advice: "Possible gastroenteritis or food poisoning. Stay hydrated.",
      care: ["Drink ORS regularly", "Eat bland foods (rice, bread, banana)", "Avoid dairy", "Rest"],
      doctor: "See doctor if diarrhea > 2 days or severe dehydration signs",
    },
    "Stomach Pain,Vomiting": {
      severity: "moderate",
      advice: "Could be indigestion, food poisoning, or gastritis.",
      care: ["Sip water slowly", "Ginger tea", "Avoid spicy/fatty food", "Rest"],
      doctor: "Consult if vomiting > 6 hours or unable to keep fluids",
    },
    "Diarrhea,Loss of Appetite": {
      severity: "moderate",
      advice: "Your digestive system needs rest. Likely viral gastroenteritis.",
      care: ["Rehydrate with ORS", "Eat slowly when ready", "Avoid milk products", "Rest 1-2 days"],
      doctor: "Seek help if diarrhea with fever or blood",
    },
    // Headaches
    "Headache,Dizziness": {
      severity: "mild",
      advice: "Possible migraine, dehydration, or tension headache.",
      care: ["Rest in dark room", "Apply cold compress", "Stay hydrated", "Avoid loud noises"],
      doctor: "See doctor if headaches frequent or severe",
    },
    "Headache,Fever,Body Ache": {
      severity: "moderate",
      advice: "Likely viral infection or early flu. Your body is fighting infection.",
      care: ["Complete bed rest", "Paracetamol/Ibuprofen", "Warm compress on neck", "Hydrate well"],
      doctor: "Consult within 24 hours for antivirals evaluation",
    },
    // Respiratory Distress
    "Chest Pain,Shortness of Breath": {
      severity: "critical",
      advice: "CRITICAL: Chest pain + breathing difficulty requires emergency care.",
      care: ["CALL 108 IMMEDIATELY", "Sit upright", "Don't move excessively", "Keep phone nearby"],
      doctor: "EMERGENCY: Possible heart attack, lung disease, or severe pneumonia",
    },
    "Shortness of Breath": {
      severity: "critical",
      advice: "Breathing difficulty needs immediate medical attention.",
      care: ["CALL 108 NOW", "Sit upright", "Remove tight clothing", "Avoid exertion"],
      doctor: "EMERGENCY: Could be pneumonia, asthma attack, or heart issue",
    },
    "Chest Pain": {
      severity: "critical",
      advice: "Chest pain is a warning sign. Seek emergency help immediately.",
      care: ["CALL 108 IMMEDIATELY", "Chew aspirin (if not allergic)", "Stay calm", "Don't exert"],
      doctor: "EMERGENCY: Possible cardiac event or pneumonia",
    },
    // Skin Issues
    "Rash,Itching": {
      severity: "mild",
      advice: "You have a skin condition - could be allergy, heat rash, or fungal.",
      care: ["Keep area clean and dry", "Use antihistamine cream", "Avoid scratching", "Wear cotton clothes"],
      doctor: "See dermatologist if spreads or doesn't improve in 1 week",
    },
    "Rash,Fever": {
      severity: "moderate",
      advice: "Rash with fever could indicate measles, chickenpox, or other infection.",
      care: ["Avoid touching face", "Maintain hygiene", "Isolate from others", "Calamine lotion"],
      doctor: "See doctor urgently - could be contagious",
    },
    // Eye Issues
    "Sore Eyes,Itchy Eyes": {
      severity: "mild",
      advice: "Possible conjunctivitis (pink eye) or dry eyes.",
      care: ["Avoid touching eyes", "Use sterile saline drops", "Rest eyes", "Avoid contacts"],
      doctor: "See optometrist/doctor if discharge or vision changes",
    },
    // Urinary Issues
    "Frequent Urination,Burning While Urination": {
      severity: "moderate",
      advice: "Classic UTI symptoms. Need medical attention.",
      care: ["Drink lots of water", "Avoid caffeine/alcohol", "Take warm baths", "Cranberry juice"],
      doctor: "See doctor for urine test and antibiotics",
    },
    "Burning While Urination": {
      severity: "moderate",
      advice: "Likely urinary tract infection.",
      care: ["Hydrate well", "Warm compress on lower abdomen", "Avoid spicy food"],
      doctor: "Consult doctor for diagnosis and treatment",
    },
    // Neurological
    "Trembling,Numbness": {
      severity: "moderate",
      advice: "Nerve-related symptoms need medical evaluation.",
      care: ["Avoid extreme temperatures", "Gentle movement", "Keep track of when it occurs"],
      doctor: "See neurologist or doctor for proper diagnosis",
    },
    // Mental Health
    "Anxiety,Insomnia": {
      severity: "mild",
      advice: "Stress and sleep issues are related. Relaxation needed.",
      care: ["Meditation/yoga", "Regular exercise", "Reduce screen time", "Chamomile tea"],
      doctor: "See counselor if persists or severely affecting life",
    },
    // Generic matches
    "Fever,Body Ache": {
      severity: "moderate",
      advice: "General viral infection symptoms. Your immune system is active.",
      care: ["Rest well", "Light diet", "Paracetamol for pain", "Maintain hydration"],
      doctor: "Monitor - see doctor if symptoms worsen",
    },
    "Weakness,Fatigue": {
      severity: "mild",
      advice: "Could be viral, anemia, or overwork. Body needs rest.",
      care: ["Sleep 8-10 hours", "Eat nutritious food", "Light exercise", "B-vitamins"],
      doctor: "See doctor if fatigue > 2 weeks",
    },
  };

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const checkSymptoms = () => {
    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom");
      return;
    }

    const sortedSymptoms = selectedSymptoms.sort();
    let result = null;

    // Check for exact matches first
    const exactKey = sortedSymptoms.join(",");
    if (symptomDatabase[exactKey]) {
      result = symptomDatabase[exactKey];
    } else {
      // Check for partial matches
      for (const key in symptomDatabase) {
        const keySymptoms = key.split(",");
        if (keySymptoms.every((s) => selectedSymptoms.includes(s))) {
          result = symptomDatabase[key];
          break;
        }
      }
    }

    if (result) {
      setSeverity(result.severity);
      setAdvice(result);
    } else {
      setSeverity("mild");
      setAdvice({
        severity: "mild",
        advice: `Based on your symptoms (${selectedSymptoms.join(", ")}), the condition appears mild. Monitor for changes.`,
        care: ["Rest and monitor symptoms", "Stay hydrated", "Eat nutritious food", "Track symptom progression"],
        doctor: "See doctor if symptoms persist beyond 3-5 days",
      });
    }
  };

  const getSeverityColor = () => {
    if (severity === "critical") return "#ff4444";
    if (severity === "moderate") return "#ffaa00";
    return "#00aa00";
  };

  const filteredSymptoms = commonSymptoms.filter((symptom) =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="symptom-checker">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <div className="container">
        <h1>🏥 Symptom Checker</h1>
        <p>Select your symptoms to get health guidance (Total: {commonSymptoms.length} symptoms)</p>

        <div className="search-bar-container">
          <input
            type="text"
            placeholder="🔍 Search symptoms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar"
          />
        </div>

        <div className="symptoms-grid">
          {filteredSymptoms.map((symptom) => (
            <button
              key={symptom}
              className={`symptom-btn ${
                selectedSymptoms.includes(symptom) ? "selected" : ""
              }`}
              onClick={() => toggleSymptom(symptom)}
            >
              {symptom}
            </button>
          ))}
        </div>

        {filteredSymptoms.length === 0 && (
          <div className="no-results">
            No symptoms found matching "{searchTerm}"
          </div>
        )}

        <div className="selected-count">
          Selected: {selectedSymptoms.length} symptoms
        </div>

        <button className="check-btn" onClick={checkSymptoms}>
          Check Symptoms
        </button>

        {advice && (
          <div
            className="result-box"
            style={{ borderLeft: `5px solid ${getSeverityColor()}` }}
          >
            <h2 style={{ color: getSeverityColor() }}>
              Severity:{" "}
              {severity === "critical"
                ? "🚨 CRITICAL - SEEK IMMEDIATE HELP"
                : severity === "moderate"
                  ? "⚠️ Moderate"
                  : "✅ Mild"}
            </h2>

            <p>
              <strong>Assessment:</strong> {advice.advice}
            </p>

            <div className="care-section">
              <h3>Home Care Tips:</h3>
              <ul>
                {advice.care.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="doctor-section">
              <p>
                <strong>Doctor Consultation:</strong> {advice.doctor}
              </p>
            </div>

            {severity === "critical" && (
              <button
                className="emergency-btn"
                onClick={() => navigate("/emergency")}
              >
                🚑 Go to Emergency
              </button>
            )}

            {(severity === "moderate" || severity === "critical") && (
              <button
                className="doctor-btn"
                onClick={() => navigate("/connect-doctor")}
              >
                👨‍⚕️ Connect with Doctor
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
