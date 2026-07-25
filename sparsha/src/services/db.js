import {
  collection, doc, addDoc, getDocs, getDoc,
  query, where, orderBy, serverTimestamp, updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

// ──────────────────────────────────────────────
// ASSESSMENTS (patient form submissions)
// ──────────────────────────────────────────────

/**
 * Save a new GDM assessment for a patient.
 * Returns the new document ID.
 */
export async function saveAssessment(userId, formData, result) {
  const ref = await addDoc(collection(db, "assessments"), {
    userId,
    formData,         // { age, bmi, glucose, familyHistory, activity, diet, pregnancyWeek }
    result,           // { gdm: 72, neuro: 40 }
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Get all assessments for a specific patient.
 */
export async function getPatientAssessments(userId) {
  const q = query(
    collection(db, "assessments"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

/**
 * Get all assessments (doctor view — all patients).
 */
export async function getAllAssessments() {
  const q = query(collection(db, "assessments"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ──────────────────────────────────────────────
// VOICE RESULTS
// ──────────────────────────────────────────────

export async function saveVoiceResult(userId, result) {
  const ref = await addDoc(collection(db, "voiceResults"), {
    userId,
    result,           // { prob: 42 }
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getPatientVoiceResults(userId) {
  const q = query(
    collection(db, "voiceResults"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ──────────────────────────────────────────────
// USER PROFILES
// ──────────────────────────────────────────────

export async function getUserProfile(userId) {
  const snap = await getDoc(doc(db, "users", userId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/**
 * Doctor: get all patients (users with role === "patient")
 */
export async function getAllPatients() {
  const q = query(collection(db, "users"), where("role", "==", "patient"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}