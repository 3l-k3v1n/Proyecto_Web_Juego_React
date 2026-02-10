// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_n3LcqszZqQtEYaorlQmdJJ6Se7DT0Ko",
  authDomain: "login-react-bb275.firebaseapp.com",
  projectId: "login-react-bb275",
  appId: "1:755847835859:web:518f63c60c988713f1a426"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
