# 🏥 Rural Health Connect - Complete Implementation

A comprehensive healthcare platform designed specifically for rural users, providing quick medical guidance, emergency support, doctor connection, hospital availability tracking, and pregnancy care information.

## ✨ Features

### 1. **📱 Mobile + OTP Login System**
- Secure authentication using Firebase
- OTP verification for users
- Mobile number-based registration

### 2. **🏥 Symptom Checker**
- Interactive symptom selection
- Intelligent severity assessment (Mild, Moderate, Critical)
- Personalized health advice
- Home care suggestions
- Doctor consultation recommendations
- Emergency routing for critical symptoms

### 3. **👨‍⚕️ Connect with Doctor**
- Browse available doctors by specialty
- Real-time doctor availability status
- Chat interface with doctors
- Call and video call options
- Get digital prescriptions
- Consultation fees transparency

### 4. **🏥 Nearby Hospitals & Clinics**
- Real-time bed availability tracking
- Hospital location and distance display
- Filter by availability, type, emergency status
- View services offered
- Direct calling and navigation
- Emergency contact information

### 5. **🚨 Emergency Services**
- One-click ambulance dispatch (108)
- Automatic hospital routing to nearest available facility
- Real-time tracking status
- Quick emergency contacts (Police, Ambulance, Disaster)
- Direct driver communication

### 6. **💳 Insurance Support**
- Income level-based scheme recommendations
- Government schemes (Ayushman Bharat, RSBY, ESI, PM-Suraksha, etc.)
- Private insurance options
- Application guidance
- Network hospital information

### 7. **🤰 Pregnancy Care**
- Trimester-wise guidance (1st, 2nd, 3rd)
- Pregnancy precautions
- Diet and nutrition plans
- Health tips
- Warning signs
- Direct links to doctor consultation and hospitals

### 8. **🚪 Secure Logout**
- Session management
- Secure sign-out functionality

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router 7
- **Backend**: Node.js, Firebase
- **Authentication**: Firebase Phone Authentication
- **Styling**: CSS with responsive design
- **Build Tool**: Vite
- **Package Manager**: npm

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account

### Clone and Setup

```bash
# Clone the repository
cd rural-health-connect

# Install dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Environment Configuration

The Firebase configuration is already set up in `src/firebase.js`:

```javascript
apiKey: "AIzaSyDySO23bjF9nUuBV46Iz9Y8_wbId3wg7qU"
authDomain: "rural-health-connect-41a63.firebaseapp.com"
projectId: "rural-health-connect-41a63"
```

### Running the Application

#### Development Mode

```bash
# Terminal 1: Start Frontend
npm run dev

# Terminal 2: Start Backend (if needed)
cd backend
npm start
```

The app will be available at `http://localhost:5173`

#### Production Build

```bash
npm run build
npm run preview
```

## 🎯 How to Use

### 1. **Login**
- Navigate to `/login`
- Enter your 10-digit mobile number
- Click "Send OTP"
- Enter the OTP received
- Click "Verify OTP" to access the dashboard

### 2. **Symptom Checker**
- Select your symptoms from the available options
- Click "Check Symptoms"
- Get instant health advice based on severity
- Follow home care tips or connect with a doctor

### 3. **Connect with Doctor**
- Browse available doctors
- See their ratings, experience, and consultation fees
- Click "Connect Now" to start a chat
- Use call/video call options if needed

### 4. **Find Hospitals**
- View nearby hospitals and clinics
- Filter by availability, government status, emergency
- Check bed availability in real-time
- Get directions and contact information

### 5. **Emergency Services**
- Click the large red "CALL AMBULANCE" button
- System automatically routes to nearest hospital with beds
- Track ambulance status in real-time
- Contact driver directly if needed

### 6. **Insurance Support**
- Select your financial level
- View government and private insurance schemes
- Get application guidance
- Apply for suitable schemes

### 7. **Pregnancy Care**
- Select your trimester (1st, 2nd, or 3rd)
- Read precautions for your stage
- Follow diet and nutrition plans
- Learn health tips and warning signs
- Connect with doctors or hospitals as needed

## 📁 Project Structure

```
rural-health-connect/
├── src/
│   ├── pages/
│   │   ├── Login.jsx              # Mobile + OTP Login
│   │   ├── Dashboard.jsx          # Main Dashboard
│   │   ├── SymptomChecker.jsx     # Symptom Checker
│   │   ├── DoctorConnect.jsx      # Doctor Connection
│   │   ├── Hospitals.jsx          # Hospital Finder
│   │   ├── Emergency.jsx          # Emergency Services
│   │   ├── Insurance.jsx          # Insurance Support
│   │   ├── PregnancyCare.jsx      # Pregnancy Care
│   │   └── *.css                  # Page Styles
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── firebase.js                # Firebase Config
│   ├── App.jsx                    # Main App Routes
│   ├── main.jsx                   # React Entry Point
│   └── index.css                  # Global Styles
├── backend/
│   ├── index.cjs                  # Backend Server
│   └── package.json
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🎨 Color Scheme

- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Dark Purple)
- **Emergency**: #ff3333 (Red)
- **Success**: #27ae60 (Green)
- **Warning**: #ffaa00 (Orange)
- **Info**: #4facfe (Blue)

## 🔧 Key Components

### Authentication Flow
1. User enters mobile number
2. Firebase sends OTP
3. User verifies OTP
4. Session created
5. Redirects to dashboard

### Symptom Checker Algorithm
- User selects symptoms
- System matches against symptom database
- Generates severity level (mild, moderate, critical)
- Provides targeted advice and recommendations

### Hospital Routing
- Filters hospitals by availability
- Sorts by distance
- Selects nearest hospital with beds
- Provides ETA and contact info

### Insurance Recommendation
- Based on financial level
- Filters available schemes
- Shows eligibility and benefits
- Guides application process

## 📞 Emergency Numbers (India)

- **Ambulance**: 108 / 102
- **Police**: 100
- **Disaster**: 108

## 🚀 Future Enhancements

- [ ] Real-time GPS integration
- [ ] Doctor video consultations
- [ ] Medical records storage
- [ ] Appointment booking system
- [ ] Medicine delivery integration
- [ ] Lab test booking
- [ ] Health insurance claim tracking
- [ ] Multilingual support
- [ ] Offline mode
- [ ] Mobile app version

## 📝 License

MIT License - feel free to use and modify

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Developed with ❤️ for Rural Healthcare**
