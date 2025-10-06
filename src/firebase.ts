import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import "firebase/auth";

// const app = initializeApp({
//   apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
//   authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.REACT_APP_FIREBASE_APP_ID,
//   measurementId: process.env.REACT_APP_FIREBASE_MESAUREMENT_ID,
// });

const app = initializeApp({
  apiKey: "AIzaSyAuueEkyFd4aQxEBh8OlF6Ftp54ltQr01I",
  authDomain: "asswuffah.firebaseapp.com",
  projectId: "asswuffah",
  storageBucket: "asswuffah.appspot.com",
  messagingSenderId: "590269627039",
  appId: "1:590269627039:web:5446be610490f9acedc0aa",
  measurementId: "G-DVXGLZ95D3",
});

export const auth = getAuth(app);
export const signupUserWithEmailAndPassword = createUserWithEmailAndPassword;
export default app;
