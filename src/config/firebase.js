import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
import {getFirestore} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBMB-WcnMb6z2UQzHfkvWtRcYlcXvoFQ9g",
  authDomain: "chat-room-40664.firebaseapp.com",
  projectId: "chat-room-40664",
  storageBucket: "chat-room-40664.firebasestorage.app",
  messagingSenderId: "344397161938",
  appId: "1:344397161938:web:0275c61444756f2ee1d40b"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); 
export const provider = new GoogleAuthProvider();  
export const db = getFirestore(app); 