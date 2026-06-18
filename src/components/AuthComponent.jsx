import React from "react";
import { auth, provider } from "../config/firebase.js";
import { signInWithPopup } from "firebase/auth";
import Cookies from "universal-cookie";
import "./Auth.css";

const cookies = new Cookies();


const AuthComponent = ({setisAuth}) => {
  const handleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      cookies.set("auth-token", result.user.refreshToken, {
        path: '/'
      });
      setisAuth(true); 

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="auth">
      <p>Sign In with Google To Continue</p>
      <button onClick={handleSignIn} className="google-btn">
        <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />
        Sign In</button>
    </div>
  );
};

export default AuthComponent;
