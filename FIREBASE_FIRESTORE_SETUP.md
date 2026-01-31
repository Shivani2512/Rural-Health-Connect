# 🔥 Firebase Firestore Setup - Real Database Integration

## 📋 STEP 1: Enable Firestore in Firebase Console

1. Go to **[Firebase Console](https://console.firebase.google.com/)**
2. Select your project "rural-health-connect"
3. Click **"Firestore Database"** in left menu
4. Click **"Create Database"**
5. Choose **"Start in production mode"**
6. Select region closest to you (e.g., Asia-Southeast1 for India)
7. Click **"Create"**

✅ **Firestore is now enabled!**

---

## 📦 STEP 2: Create Collections & Data

After Firestore is enabled, you'll have a database. Now create collections:

### **Collection 1: `doctors`**

Click **"Start Collection"** → Type `doctors`

Add these 6 documents (click **"Add Document"**):

**Document ID:** `doctor_001`
```json
{
  "id": 1,
  "name": "Dr. Rajesh Kumar",
  "specialty": "General Medicine",
  "rating": 4.8,
  "experience": "12 years",
  "available": true,
  "consultationFee": 200,
  "responseTime": "2-3 mins",
  "hospital": "City Hospital",
  "location": "Hyderabad",
  "lat": 17.385044,
  "lng": 78.486671,
  "address": "123 Medical Street, Hyderabad 500001",
  "phone": "040-1234-5678",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `doctor_002`
```json
{
  "id": 2,
  "name": "Dr. Priya Singh",
  "specialty": "Pediatrics",
  "rating": 4.9,
  "experience": "10 years",
  "available": true,
  "consultationFee": 150,
  "responseTime": "5 mins",
  "hospital": "City Hospital",
  "location": "Hyderabad",
  "lat": 17.385044,
  "lng": 78.486671,
  "address": "123 Medical Street, Hyderabad 500001",
  "phone": "040-1234-5678",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `doctor_003`
```json
{
  "id": 3,
  "name": "Dr. Amit Patel",
  "specialty": "Emergency Medicine",
  "rating": 4.7,
  "experience": "15 years",
  "available": false,
  "consultationFee": 300,
  "responseTime": "Available after 6 PM",
  "hospital": "Rural Health Center",
  "location": "Warangal",
  "lat": 17.968901,
  "lng": 79.594055,
  "address": "456 Health Road, Warangal 506001",
  "phone": "08712-456-789",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `doctor_004`
```json
{
  "id": 4,
  "name": "Dr. Meera Gupta",
  "specialty": "General Medicine",
  "rating": 4.6,
  "experience": "8 years",
  "available": true,
  "consultationFee": 180,
  "responseTime": "3-4 mins",
  "hospital": "Rural Health Center",
  "location": "Warangal",
  "lat": 17.968901,
  "lng": 79.594055,
  "address": "456 Health Road, Warangal 506001",
  "phone": "08712-456-789",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `doctor_005`
```json
{
  "id": 5,
  "name": "Dr. Suresh Kumar",
  "specialty": "Cardiology",
  "rating": 4.9,
  "experience": "18 years",
  "available": true,
  "consultationFee": 250,
  "responseTime": "1-2 mins",
  "hospital": "Vijayawada Medical Complex",
  "location": "Vijayawada",
  "lat": 16.5062,
  "lng": 80.6480,
  "address": "321 Doctor Lane, Vijayawada 520002",
  "phone": "0866-789-0123",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `doctor_006`
```json
{
  "id": 6,
  "name": "Dr. Arjun Patel",
  "specialty": "General Medicine",
  "rating": 4.7,
  "experience": "11 years",
  "available": true,
  "consultationFee": 170,
  "responseTime": "4-5 mins",
  "hospital": "Rural Clinic Khammam",
  "location": "Khammam",
  "lat": 17.2687,
  "lng": 79.1339,
  "address": "654 Health Park, Khammam 507001",
  "phone": "08742-234-567",
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

---

### **Collection 2: `hospitals`**

Click **"Start Collection"** → Type `hospitals`

Add these 5 documents:

**Document ID:** `hospital_001`
```json
{
  "id": 1,
  "name": "City Hospital",
  "location": "Hyderabad",
  "lat": 17.385044,
  "lng": 78.486671,
  "address": "123 Medical Street, Hyderabad 500001",
  "phone": "040-1234-5678",
  "bedsAvailable": true,
  "doctorAvailable": true,
  "doctors": ["Dr. Rajesh Kumar", "Dr. Priya Singh"],
  "services": ["Emergency", "Surgery", "Pediatrics", "ICU"],
  "rating": 4.7,
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `hospital_002`
```json
{
  "id": 2,
  "name": "Rural Health Center",
  "location": "Warangal",
  "lat": 17.968901,
  "lng": 79.594055,
  "address": "456 Health Road, Warangal 506001",
  "phone": "08712-456-789",
  "bedsAvailable": true,
  "doctorAvailable": true,
  "doctors": ["Dr. Amit Patel", "Dr. Meera Gupta"],
  "services": ["Emergency", "General Checkup", "OPD", "Pharmacy"],
  "rating": 4.5,
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `hospital_003`
```json
{
  "id": 3,
  "name": "Community Clinic",
  "location": "Hyderabad",
  "lat": 17.3850,
  "lng": 78.4867,
  "address": "789 Wellness Way, Hyderabad 500012",
  "phone": "040-2222-3333",
  "bedsAvailable": false,
  "doctorAvailable": true,
  "doctors": ["Dr. Rajesh Kumar"],
  "services": ["General Checkup", "Immunization", "Pharmacy"],
  "rating": 4.3,
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `hospital_004`
```json
{
  "id": 4,
  "name": "Vijayawada Medical Complex",
  "location": "Vijayawada",
  "lat": 16.5062,
  "lng": 80.6480,
  "address": "321 Doctor Lane, Vijayawada 520002",
  "phone": "0866-789-0123",
  "bedsAvailable": true,
  "doctorAvailable": true,
  "doctors": ["Dr. Suresh Kumar"],
  "services": ["Cardiology", "Emergency", "ICU", "Surgery"],
  "rating": 4.8,
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

**Document ID:** `hospital_005`
```json
{
  "id": 5,
  "name": "Khammam Rural Clinic",
  "location": "Khammam",
  "lat": 17.2687,
  "lng": 79.1339,
  "address": "654 Health Park, Khammam 507001",
  "phone": "08742-234-567",
  "bedsAvailable": true,
  "doctorAvailable": true,
  "doctors": ["Dr. Arjun Patel"],
  "services": ["General Medicine", "OPD", "Emergency", "Lab"],
  "rating": 4.4,
  "createdAt": [server timestamp],
  "updatedAt": [server timestamp]
}
```

---

### **Collection 3: `chatMessages`** (optional - for real chat history)

You don't need to add any initial data here. The app will create messages automatically.

---

### **Collection 4: `appointments`** (optional - for future booking feature)

You don't need to add any initial data here. The app will create appointments when users book.

---

## ✅ DONE!

Your Firestore database now has:
- ✅ 6 doctors
- ✅ 5 hospitals
- ✅ Ready for chat messages
- ✅ Ready for appointments

**Next Step:** I'll update your code to use Firestore instead of hardcoded data!
