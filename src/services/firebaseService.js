import { 
  collection, 
  getDocs, 
  getDoc,
  query, 
  where, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  onSnapshot,
  orderBy 
} from "firebase/firestore";
import { db } from "../firebase";

// ============= DOCTORS =============

// Get all doctors from Firestore
export const getAllDoctors = async () => {
  try {
    const doctorsRef = collection(db, "doctors");
    const snapshot = await getDocs(doctorsRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      firebaseId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
};

// Get doctors by hospital
export const getDoctorsByHospital = async (hospitalName) => {
  try {
    const doctorsRef = collection(db, "doctors");
    const q = query(doctorsRef, where("hospital", "==", hospitalName));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      firebaseId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching doctors by hospital:", error);
    return [];
  }
};

// Add new doctor (for admin)
export const addDoctor = async (doctorData) => {
  try {
    const docRef = await addDoc(collection(db, "doctors"), {
      ...doctorData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding doctor:", error);
    throw error;
  }
};

// Update doctor
export const updateDoctor = async (doctorId, updatedData) => {
  try {
    const docRef = doc(db, "doctors", doctorId);
    await updateDoc(docRef, {
      ...updatedData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating doctor:", error);
    throw error;
  }
};

// Delete doctor
export const deleteDoctor = async (doctorId) => {
  try {
    await deleteDoc(doc(db, "doctors", doctorId));
  } catch (error) {
    console.error("Error deleting doctor:", error);
    throw error;
  }
};

// ============= HOSPITALS =============

// Get all hospitals from Firestore
export const getAllHospitals = async () => {
  try {
    const hospitalsRef = collection(db, "hospitals");
    const snapshot = await getDocs(hospitalsRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      firebaseId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error fetching hospitals:", error);
    return [];
  }
};

// Add new hospital (for admin)
export const addHospital = async (hospitalData) => {
  try {
    const docRef = await addDoc(collection(db, "hospitals"), {
      ...hospitalData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding hospital:", error);
    throw error;
  }
};

// Update hospital
export const updateHospital = async (hospitalId, updatedData) => {
  try {
    const docRef = doc(db, "hospitals", hospitalId);
    await updateDoc(docRef, {
      ...updatedData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error updating hospital:", error);
    throw error;
  }
};

// Delete hospital
export const deleteHospital = async (hospitalId) => {
  try {
    await deleteDoc(doc(db, "hospitals", hospitalId));
  } catch (error) {
    console.error("Error deleting hospital:", error);
    throw error;
  }
};

// ============= CHAT MESSAGES =============

// Get chat history between user and doctor
export const getChatMessages = async (doctorId, userId) => {
  try {
    const messagesRef = collection(db, "chatMessages");
    const q = query(
      messagesRef,
      where("doctorId", "==", doctorId),
      where("userId", "==", userId),
      orderBy("timestamp", "asc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate()
    }));
  } catch (error) {
    console.error("Error fetching messages:", error);
    return [];
  }
};

// Send chat message
export const sendChatMessage = async (message) => {
  try {
    const docRef = await addDoc(collection(db, "chatMessages"), {
      ...message,
      timestamp: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

// Listen to chat messages (real-time)
export const listenToChatMessages = (doctorId, userId, callback) => {
  try {
    const messagesRef = collection(db, "chatMessages");
    const q = query(
      messagesRef,
      where("doctorId", "==", doctorId),
      where("userId", "==", userId),
      orderBy("timestamp", "asc")
    );
    
    return onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate()
      }));
      callback(messages);
    });
  } catch (error) {
    console.error("Error listening to messages:", error);
    return null;
  }
};

// ============= APPOINTMENTS =============

// Get user appointments
export const getUserAppointments = async (userId) => {
  try {
    const appointmentsRef = collection(db, "appointments");
    const q = query(
      appointmentsRef,
      where("userId", "==", userId),
      orderBy("appointmentDate", "asc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      appointmentDate: doc.data().appointmentDate?.toDate()
    }));
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return [];
  }
};

// Book appointment
export const bookAppointment = async (appointmentData) => {
  try {
    const docRef = await addDoc(collection(db, "appointments"), {
      ...appointmentData,
      createdAt: serverTimestamp(),
      status: "pending"
    });
    return docRef.id;
  } catch (error) {
    console.error("Error booking appointment:", error);
    throw error;
  }
};

// Cancel appointment
export const cancelAppointment = async (appointmentId) => {
  try {
    const docRef = doc(db, "appointments", appointmentId);
    await updateDoc(docRef, { status: "cancelled" });
  } catch (error) {
    console.error("Error cancelling appointment:", error);
    throw error;
  }
};

// ============= USERS =============

// Save user profile
export const saveUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      ...profileData,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error("Error saving profile:", error);
    throw error;
  }
};

// Get user profile
export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const snapshot = await getDoc(userRef);
    if (snapshot.exists()) {
      return snapshot.data();
    }
    return null;
  } catch (error) {
    console.error("Error fetching profile:", error);
    return null;
  }
};
