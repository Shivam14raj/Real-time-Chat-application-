import React, { useState, useRef, useEffect } from "react";
import AuthComponent from "./components/AuthComponent";
import Cookies from "universal-cookie";
import './App.css' 
import Chat from "./components/Chat";

const cookies = new Cookies();
const App = () => {
  // check if the user is logged in or not
  const [isAuth, setIsAuth] = useState(false);
  const [room, setRoom] = useState(""); 
  const roomInputRef = useRef(null); 

  useEffect(()=>{
    const token = cookies.get('auth-token')
    if(token){
      setIsAuth(true);
    }
  }, [])    

  if (!isAuth) {
    return (
      <div>
        <AuthComponent setIsAuth = {setIsAuth} />
      </div>
    );
  } 

   return <div>{room ? <div> <Chat room = {room}  />  </div> :
    <div className="room">
     <label>Enter room name</label> 
     <input type="text" placeholder="enter room name" ref={roomInputRef} />
     <button onClick={() => setRoom(roomInputRef.current.value)}>Enter chat</button>
     </div> }
      </div>

};

export default App;
