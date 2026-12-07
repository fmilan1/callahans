import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    setPersistence,
    browserLocalPersistence,
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import {
    getFirestore,
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy
} from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => { });
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
// prompt: "select_account" eltávolítva – iOS standalone módban megakadályozta a mentett fiókok megjelenését

const isStandaloneIosPwa = () => {
    const ua = navigator.userAgent || "";
    const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    return isIos && isStandalone;
};

export const loginWithGoogle = async () => {
    if (isStandaloneIosPwa()) {
        return signInWithRedirect(auth, googleProvider);
    }
    try {
        return await signInWithPopup(auth, googleProvider);
    } catch (err) {
        if (err?.code === "auth/popup-blocked" || err?.code === "auth/operation-not-supported-in-this-environment") {
            return signInWithRedirect(auth, googleProvider);
        }
        throw err;
    }
};

export const logoutUser = () => signOut(auth);
export { onAuthStateChanged, getRedirectResult };

export const getUserCallahansRef = (uid) => collection(db, "users", uid, "callahans");
export { addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy };
