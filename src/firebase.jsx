// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtODEVGt2p314B0PBwiha17KyScPOUlhw",
  authDomain: "donor-duo.firebaseapp.com",
  projectId: "donor-duo",
  storageBucket: "donor-duo.firebasestorage.app",
  messagingSenderId: "857389220643",
  appId: "1:857389220643:web:5996a115557bac58454296"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;