// Firebase v10 Modular SDK (Correct Links)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA3k_m12VhyN0P3g6cmXt4cwn7CV8dUCUk",
  authDomain: "ai-resume-screener-5eefc.firebaseapp.com",
  projectId: "ai-resume-screener-5eefc",
  storageBucket: "ai-resume-screener-5eefc.appspot.com",
  messagingSenderId: "253367080885",
  appId: "1:253367080885:web:49597cdae0a8c7a7fb2bfc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
