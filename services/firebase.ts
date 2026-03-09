import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyAzfMnMZ8UnAJaFyD2DDmJT9uCNFjAggcE",
  authDomain: "first-firebase-app-e220f.firebaseapp.com",
  projectId: "first-firebase-app-e220f",
  storageBucket: "first-firebase-app-e220f.firebasestorage.app",
  messagingSenderId: "327721150691",
  appId: "1:327721150691:web:0b23474f34d091659cfdd6",
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
