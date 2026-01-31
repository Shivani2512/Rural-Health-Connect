// Sample Hospital Data with Coordinates
// How to get coordinates:
// 1. Open Google Maps
// 2. Search for the hospital name
// 3. Right-click the hospital marker → "What's here?"
// 4. Copy lat,lng from the search box
// 5. Replace the example coordinates below with real ones

export const hospitals = [
  {
    id: 1,
    name: "City Hospital",
    location: "Hyderabad",
    bedsAvailable: true,
    doctorAvailable: true,
    lat: 17.385044,
    lng: 78.486671,
    address: "123 Medical Street, Hyderabad 500001",
    phone: "040-1234-5678",
    doctors: ["Dr. Rajesh Kumar", "Dr. Priya Singh"],
    services: ["Emergency", "Surgery", "Pediatrics", "ICU"],
    rating: 4.7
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
    phone: "08712-456-789",
    doctors: ["Dr. Amit Patel", "Dr. Meera Gupta"],
    services: ["Emergency", "General Consultation", "Maternity"],
    rating: 4.5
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
    phone: "08694-123-456",
    doctors: ["Dr. Vikram Singh"],
    services: ["General Consultation", "Vaccinations"],
    rating: 4.2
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
    phone: "0866-789-0123",
    doctors: ["Dr. Suresh Kumar", "Dr. Anjali Reddy"],
    services: ["Emergency", "Cardiology", "Surgery", "ICU"],
    rating: 4.8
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
    phone: "08742-234-567",
    doctors: ["Dr. Arjun Patel"],
    services: ["General Consultation", "Emergency"],
    rating: 4.6
  }
];

// HELPER: Generate Google Maps link for a hospital
export const getGoogleMapsLink = (hospital) => {
  return `https://www.google.com/maps/search/${encodeURIComponent(hospital.name)}/@${hospital.lat},${hospital.lng},15z`;
};

// HELPER: Generate OpenStreetMap link for a hospital
export const getOpenStreetMapLink = (hospital) => {
  return `https://www.openstreetmap.org/?mlat=${hospital.lat}&mlon=${hospital.lng}&zoom=15`;
};

// HELPER: Generate WhatsApp link
export const getWhatsAppLink = (phoneNumber) => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/91${cleaned}`;
};
