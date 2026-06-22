import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";

export interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export async function submitLead(payload: LeadPayload): Promise<void> {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase n'est pas configuré. Veuillez définir les variables d'environnement.",
    );
  }

  await addDoc(collection(db, "leads"), {
    ...payload,
    source: "website",
    status: "new",
    createdAt: serverTimestamp(),
  });
}
