const express = require('express');
const cors = require('cors');

const hospitals = [
  {
    id: 1,
    name: "City Hospital",
    location: "Hyderabad",
    bedsAvailable: true,
    doctorAvailable: true,
    lat: 17.385044,
    lng: 78.486671,
    address: "123 Medical Street, Hyderabad 500001",
    phone: "04012345678",
    doctors: [
      { name: "Dr. Rajesh Kumar", phone: "04011112222", speciality: "General" },
      { name: "Dr. Priya Singh", phone: "04033334444", speciality: "Pediatrics" }
    ]
  },
  {
    id: 2,
    name: "Rural Health Center",
    location: "Warangal",
    bedsAvailable: false,
    doctorAvailable: true,
    lat: 17.968901,
    lng: 79.594055,
    address: "456 Health Road, Warangal 506001",
    phone: "08712456789",
    doctors: [
      { name: "Dr. Amit Patel", phone: "08712111222", speciality: "OB/GYN" },
      { name: "Dr. Meera Gupta", phone: "08712333444", speciality: "General" }
    ]
  },
  {
    id: 3,
    name: "Community Clinic",
    location: "Nalgonda",
    bedsAvailable: true,
    doctorAvailable: false,
    lat: 17.0575,
    lng: 79.2684,
    address: "789 Care Avenue, Nalgonda 508001",
    phone: "08694123456",
    doctors: [
      { name: "Dr. Vikram Singh", phone: "08694111000", speciality: "General" }
    ]
  },
  {
    id: 4,
    name: "Vijayawada Medical Complex",
    location: "Vijayawada",
    bedsAvailable: true,
    doctorAvailable: true,
    lat: 16.5062,
    lng: 80.6480,
    address: "321 Doctor Lane, Vijayawada 520002",
    phone: "08667890123",
    doctors: [
      { name: "Dr. Suresh Kumar", phone: "08667111222", speciality: "Cardiology" },
      { name: "Dr. Anjali Reddy", phone: "08667333444", speciality: "Surgery" }
    ]
  },
  {
    id: 5,
    name: "Rural Clinic Khammam",
    location: "Khammam",
    bedsAvailable: true,
    doctorAvailable: true,
    lat: 17.2687,
    lng: 79.1339,
    address: "654 Health Park, Khammam 507001",
    phone: "08742234567",
    doctors: [
      { name: "Dr. Arjun Patel", phone: "08742111000", speciality: "General" }
    ]
  }
];

function haversineDistance(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const app = express();
app.use(cors());
app.use(express.json());

// Get all hospitals (optionally nearby filtering)
app.get('/api/hospitals', (req, res) => {
  const { lat, lng, radius } = req.query;
  if (lat && lng) {
    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    const RADIUS_KM = radius ? parseFloat(radius) : 50;

    const withDistance = hospitals.map(h => ({
      ...h,
      distance: haversineDistance(userLat, userLng, h.lat, h.lng)
    }));

    const nearby = withDistance.filter(h => h.distance <= RADIUS_KM).sort((a, b) => a.distance - b.distance);
    return res.json(nearby);
  }
  res.json(hospitals);
});

// Get single hospital and suggest nearest alternative if busy/no beds
app.get('/api/hospitals/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const hospital = hospitals.find(h => h.id === id);
  if (!hospital) return res.status(404).json({ error: 'Hospital not found' });

  const { lat, lng } = req.query;
  let alternative = null;
  if ((hospital.bedsAvailable === false) && lat && lng) {
    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    const withDistance = hospitals
      .filter(h => h.id !== hospital.id)
      .map(h => ({ ...h, distance: haversineDistance(userLat, userLng, h.lat, h.lng) }))
      .sort((a, b) => a.distance - b.distance);
    alternative = withDistance.length ? withDistance[0] : null;
  }

  res.json({ hospital, alternative });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
