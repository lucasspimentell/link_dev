
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";






const firebaseConfig = {
  apiKey: "AIzaSyCAsd0KSYZcfRApVHS1aud24iR3hUIABBE",
  authDomain: "reactfire-ee5d0.firebaseapp.com",
  projectId: "reactfire-ee5d0",
  storageBucket: "reactfire-ee5d0.firebasestorage.app",
  messagingSenderId: "1088969814686",
  appId: "1:1088969814686:web:45e57f3ffc0769403b418f"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const banco = getFirestore(app);

export { auth, banco };

