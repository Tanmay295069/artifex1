import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

function getServiceAccount() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return { projectId, clientEmail, privateKey };
}

const serviceAccount = getServiceAccount();

const firebaseAdminApp =
  getApps()[0] ||
  (serviceAccount
    ? initializeApp({
        credential: cert(serviceAccount),
      })
    : null);

export async function verifyFirebaseIdToken(idToken: string) {
  if (!firebaseAdminApp) {
    throw new Error(
      "Firebase Admin env vars missing. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY.",
    );
  }

  const auth = getAuth(firebaseAdminApp);
  return auth.verifyIdToken(idToken);
}
