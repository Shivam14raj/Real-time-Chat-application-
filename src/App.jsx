import React, { useState, useRef, useEffect } from "react";
import AuthComponent from "./components/AuthComponent";
import Cookies from "universal-cookie";
import "./App.css";
import Chat from "./components/Chat";
import { signOut } from "firebase/auth";
import { auth } from "./config/firebase";

const cookies = new Cookies();

const App = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [room, setRoom] = useState("");
  const roomInputRef = useRef(null);

  useEffect(() => {
    const token = cookies.get("auth-token");
    if (token) setIsAuth(true);
  }, []);

  const signUserOut = async () => {
    await signOut(auth);
    cookies.remove("auth-token");
    setIsAuth(false);
    setRoom(null);
  };

  if (!isAuth) {
    return <AuthComponent setIsAuth={setIsAuth} />;
  }

  return (
    <>
      {room ? (
        <Chat room={room} />
      ) : (
        <div className="room">
          <label>Enter room name</label>
          <input ref={roomInputRef} placeholder="enter room name" />
          <button onClick={() => setRoom(roomInputRef.current.value)}>
            Enter chat
          </button>
        </div>
      )}

      <div className="signout">
        <button onClick={signUserOut}>Sign Out</button>
      </div>
    </>
  );
};

export default App;