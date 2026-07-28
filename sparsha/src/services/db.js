import {
  collection, doc, addDoc, getDocs, getDoc,
  query, where, orderBy, serverTimestamp, limit,
} from "firebase/firestore";
import { db } from "../firebase";

// ── helper: safely convert Firestore Timestamp / Date / null → ms ──
function toMs(val) {
  if (!val) return 0;
  if (typeof val.toDate === "function") return val.toDate().getTime();
  if (val instanceof Date) return val.getTime();
  return new Date(val).getTime();
}

// ──────────────────────────────────────────────
// ASSESSMENTS
// ──────────────────────────────────────────────

export async function saveAssessment(userId, formData, result) {
  const ref = await addDoc(collection(db, "assessments"), {
    userId,
    formData,
    result,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getPatientAssessments(userId) {
  try {
    // Try with orderBy first (needs index)
    const q = query(
      collection(db, "assessments"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    // Index missing — fall back to unordered query, sort client-side
    if (e.code === "failed-precondition" || e.message?.includes("index")) {
      console.warn("Firestore index missing for assessments — sorting client-side. Create index at:", e.message);
      const q2 = query(
        collection(db, "assessments"),
        where("userId", "==", userId),
        limit(50)
      );
      const snap2 = await getDocs(q2);
      const docs = snap2.docs.map(d => ({ id: d.id, ...d.data() }));
      // sort newest first client-side
      return docs.sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt));
    }
    throw e;
  }
}

export async function getAllAssessments() {
  try {
    const q = query(collection(db, "assessments"), orderBy("createdAt", "desc"), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    const q2 = query(collection(db, "assessments"), limit(200));
    const snap2 = await getDocs(q2);
    const docs = snap2.docs.map(d => ({ id: d.id, ...d.data() }));
    return docs.sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt));
  }
}

// ──────────────────────────────────────────────
// VOICE RESULTS
// ──────────────────────────────────────────────

export async function saveVoiceResult(userId, result) {
  const ref = await addDoc(collection(db, "voiceResults"), {
    userId,
    result,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getPatientVoiceResults(userId) {
  try {
    const q = query(
      collection(db, "voiceResults"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    if (e.code === "failed-precondition" || e.message?.includes("index")) {
      console.warn("Firestore index missing for voiceResults — sorting client-side.");
      const q2 = query(
        collection(db, "voiceResults"),
        where("userId", "==", userId),
        limit(50)
      );
      const snap2 = await getDocs(q2);
      const docs = snap2.docs.map(d => ({ id: d.id, ...d.data() }));
      return docs.sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt));
    }
    throw e;
  }
}

// ──────────────────────────────────────────────
// USER PROFILES
// ──────────────────────────────────────────────

export async function getUserProfile(userId) {
  const snap = await getDoc(doc(db, "users", userId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getAllPatients() {
  const q = query(collection(db, "users"), where("role", "==", "patient"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}