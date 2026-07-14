import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs,
  writeBatch
} from "firebase/firestore";
import { 
  ref, 
  uploadBytes, 
  getDownloadURL 
} from "firebase/storage";
import { db, storage } from "../lib/firebase";
import { Student, SchoolEvent } from "../types";
import { MOCK_STUDENTS } from "../components/AdmissionModule";
import { mockFeesData } from "../components/FeesAdminModule";

// Real-time Update Guard Flags to prevent cycle loops
let isSyncingStudents = false;
let isSyncingEvents = false;
let isSyncingFees = false;
let isSyncingNotifications = false;

// Last known Firestore SHA/JSON representations
let lastStudentsJson = "";
let lastEventsJson = "";
let lastFeesJson = "";
let lastNotificationsJson = "";

// ----------------------------------------------------------------
// Firebase Storage Upload Helpers
// ----------------------------------------------------------------
export async function uploadFileToStorage(folder: string, fileName: string, file: File): Promise<string> {
  try {
    const storageRef = ref(storage, `${folder}/${Date.now()}_${fileName}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return downloadUrl;
  } catch (error) {
    console.error("Failed to upload file to Firebase Storage:", error);
    throw error;
  }
}

// Helper to convert base64 image or File to Storage url if needed
export async function uploadBase64OrFileToStorage(folder: string, filename: string, target: File | string): Promise<string> {
  if (target instanceof File) {
    return await uploadFileToStorage(folder, filename, target);
  }
  // If it's a base64 string, upload as dataurl representation
  if (typeof target === 'string' && target.startsWith('data:')) {
    try {
      const response = await fetch(target);
      const blob = await response.blob();
      const storageRef = ref(storage, `${folder}/${Date.now()}_${filename}`);
      const snapshot = await uploadBytes(storageRef, blob);
      return await getDownloadURL(snapshot.ref);
    } catch (e) {
      console.error("Base64 upload failed, falling back to original:", e);
      return target;
    }
  }
  return target;
}

// ----------------------------------------------------------------
// Firestore DB Sync Engine
// ----------------------------------------------------------------
export function startFirebaseSync() {
  console.log("Initializing Kakatiya Vidya Niketan School ERP Firebase Synchronization Link...");

  // 1. SYNC STUDENTS
  const studentsCol = collection(db, "students");
  
  // Real-time Listener from Firestore -> Client LocalStorage
  onSnapshot(studentsCol, async (snapshot) => {
    isSyncingStudents = true;
    try {
      let list: Student[] = [];
      snapshot.forEach(doc => {
        list.push(doc.data() as Student);
      });

      // Seed if cloud is empty
      if (list.length === 0) {
        console.log("Firestore students collection is empty. Seeding defaults...");
        const batch = writeBatch(db);
        const seededList = MOCK_STUDENTS;
        seededList.forEach(student => {
          const docRef = doc(db, "students", student.admissionNo);
          batch.set(docRef, student);
        });
        await batch.commit();
        list = seededList;
      }

      const jsonStr = JSON.stringify(list);
      if (jsonStr !== lastStudentsJson) {
        lastStudentsJson = jsonStr;
        localStorage.setItem("kvnGlobalStudents", jsonStr);
        window.dispatchEvent(new Event("kvnStudentsUpdated"));
      }
    } catch (e) {
      console.error("Error reading students from Firestore:", e);
    } finally {
      isSyncingStudents = false;
    }
  });

  // Client-Side Event Listener -> Firestore
  window.addEventListener("kvnStudentsUpdated", async () => {
    if (isSyncingStudents) return; // Ignore updates triggered by firestore listener
    try {
      const localValue = localStorage.getItem("kvnGlobalStudents");
      if (!localValue) return;
      const currentList: Student[] = JSON.parse(localValue);
      const currentListJson = JSON.stringify(currentList);
      
      // Only push if local actually changed from last firestore snapshot
      if (currentListJson !== lastStudentsJson) {
        lastStudentsJson = currentListJson;
        console.log("Syncing modified student records to Firestore...");
        
        // Push individually
        for (const student of currentList) {
          const docRef = doc(db, "students", student.admissionNo);
          await setDoc(docRef, student);
        }
      }
    } catch (err) {
      console.error("Failed to sync modified student list to Firestore:", err);
    }
  });


  // 2. SYNC FEES
  const feesCol = collection(db, "fees");

  onSnapshot(feesCol, async (snapshot) => {
    isSyncingFees = true;
    try {
      let list: any[] = [];
      snapshot.forEach(doc => {
        list.push(doc.data());
      });

      // Seed if cloud is empty
      if (list.length === 0) {
        console.log("Firestore fees collection is empty. Seeding defaults...");
        const batch = writeBatch(db);
        mockFeesData.forEach(fee => {
          const key = fee.admissionNo || fee.studentId;
          const docRef = doc(db, "fees", key);
          batch.set(docRef, fee);
        });
        await batch.commit();
        list = mockFeesData;
      }

      const jsonStr = JSON.stringify(list);
      if (jsonStr !== lastFeesJson) {
        lastFeesJson = jsonStr;
        localStorage.setItem("kvnFeeRecords", jsonStr);
        window.dispatchEvent(new Event("kvnFeesUpdated"));
      }
    } catch (e) {
      console.error("Error reading fees from Firestore:", e);
    } finally {
      isSyncingFees = false;
    }
  });

  window.addEventListener("kvnFeesUpdated", async () => {
    if (isSyncingFees) return;
    try {
      const localValue = localStorage.getItem("kvnFeeRecords");
      if (!localValue) return;
      const currentList = JSON.parse(localValue);
      const currentListJson = JSON.stringify(currentList);
      
      if (currentListJson !== lastFeesJson) {
        lastFeesJson = currentListJson;
        console.log("Syncing modified fee records to Firestore...");
        for (const record of currentList) {
          const key = record.admissionNo || record.studentId;
          const docRef = doc(db, "fees", key);
          await setDoc(docRef, record);
        }
      }
    } catch (err) {
      console.error("Failed to sync modified fees to Firestore:", err);
    }
  });


  // 3. SYNC EVENTS
  const eventsCol = collection(db, "events");

  onSnapshot(eventsCol, async (snapshot) => {
    isSyncingEvents = true;
    try {
      let list: SchoolEvent[] = [];
      snapshot.forEach(doc => {
        list.push(doc.data() as SchoolEvent);
      });

      // Seed if cloud is empty
      if (list.length === 0) {
        console.log("Firestore events collection is empty. Fetching from initial...");
        const response = localStorage.getItem("kvnSchoolEvents");
        const initialEvents = response ? JSON.parse(response) : [];
        if (initialEvents.length > 0) {
          const batch = writeBatch(db);
          initialEvents.forEach((evt: SchoolEvent) => {
            const docRef = doc(db, "events", evt.id);
            batch.set(docRef, evt);
          });
          await batch.commit();
          list = initialEvents;
        }
      }

      const jsonStr = JSON.stringify(list);
      if (jsonStr !== lastEventsJson) {
        lastEventsJson = jsonStr;
        localStorage.setItem("kvnSchoolEvents", jsonStr);
        window.dispatchEvent(new Event("kvnEventsUpdated"));
      }
    } catch (e) {
      console.error("Error reading events from Firestore:", e);
    } finally {
      isSyncingEvents = false;
    }
  });

  window.addEventListener("kvnEventsUpdated", async () => {
    if (isSyncingEvents) return;
    try {
      const localValue = localStorage.getItem("kvnSchoolEvents");
      if (!localValue) return;
      const currentList: SchoolEvent[] = JSON.parse(localValue);
      const currentListJson = JSON.stringify(currentList);
      
      if (currentListJson !== lastEventsJson) {
        lastEventsJson = currentListJson;
        console.log("Syncing modified events to Firestore...");
        for (const evt of currentList) {
          const docRef = doc(db, "events", evt.id);
          await setDoc(docRef, evt);
        }
      }
    } catch (err) {
      console.error("Failed to sync modified events to Firestore:", err);
    }
  });


  // 4. SYNC NOTIFICATIONS
  const notificationsCol = collection(db, "notifications");

  onSnapshot(notificationsCol, async (snapshot) => {
    isSyncingNotifications = true;
    try {
      let list: any[] = [];
      snapshot.forEach(doc => {
        list.push(doc.data());
      });

      const jsonStr = JSON.stringify(list);
      if (jsonStr !== lastNotificationsJson) {
        lastNotificationsJson = jsonStr;
        localStorage.setItem("kvnRealtimeNotifications", jsonStr);
        window.dispatchEvent(new Event("kvnParentNotificationsUpdated"));
      }
    } catch (e) {
      console.error("Error reading notifications from Firestore:", e);
    } finally {
      isSyncingNotifications = false;
    }
  });

  window.addEventListener("kvnParentNotificationsUpdated", async () => {
    if (isSyncingNotifications) return;
    try {
      const localValue = localStorage.getItem("kvnRealtimeNotifications");
      if (!localValue) return;
      const currentList = JSON.parse(localValue);
      const currentListJson = JSON.stringify(currentList);
      
      if (currentListJson !== lastNotificationsJson) {
        lastNotificationsJson = currentListJson;
        console.log("Syncing direct notifications history to Firestore...");
        for (const notif of currentList) {
          const docRef = doc(db, "notifications", notif.id);
          await setDoc(docRef, notif);
        }
      }
    } catch (err) {
      console.error("Failed to sync notifications to Firestore:", err);
    }
  });
}
