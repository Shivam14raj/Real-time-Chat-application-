import React, { useEffect, useState } from "react";
import "./Chat.css";
import { addDoc, collection, serverTimestamp, onSnapshot, query, where, orderBy } from "firebase/firestore"; // addDoc adds a document to a collection
import { db, auth } from "../config/firebase.js";

const Chat = (props) => {
  const { room } = props;
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([]); 

  const messageRef = collection(db, "messages");

  useEffect(()=>{
    const queryMessages = query(messageRef, where("room", "==", room), orderBy("createdAt")); 
     const unsuscribe =  onSnapshot(queryMessages, (snapshot)=>{
       let messages = []; 
       snapshot.forEach((doc)=>{
         messages.push({...doc.data(), id: doc.id});  
       }); 
        setMessages(messages); 
     });  

     return ()=> unsuscribe(); // clean up function 
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(newMessage);  
    if (!newMessage.trim()) return;

    if (!auth.currentUser) {
      console.log("user not authenticated yet");
      return;
    }
    console.log("Auth user:", auth.currentUser);
    console.log("Room:", room);

    await addDoc(messageRef, {
      text: newMessage,
      createdAt: serverTimestamp(),
      user: auth.currentUser.displayName || "Anonymous",
      room,
    });

    setNewMessage(""); // after we add message to firestore just empty it
  };

  return (
    <div className="chat-app">
      <div className="header">Welcome to: {room.toUpperCase()}</div>
      <div className="messages">
        {messages.map((message)=> 
          <div className="message" key={message.id}> 
             <span className="user"> {message.user}: </span>
             {message.text}
           </div>
        )}
       </div>
      <form action="" className="newMesssageForm" onSubmit={handleSubmit}>
        <input
          type="text"
          className="newMessageInput"
          placeholder="Type your message here..."
          onChange={(e) => setNewMessage(e.target.value)}
          value={newMessage}
        />

        <button type="submit" className="send-button">
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;
