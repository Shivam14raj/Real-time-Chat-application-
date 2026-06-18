import React, { useState } from "react";
import "./Chat.css";
import { addDoc, collection, serverTimestamp } from "firebase/firestore"; // addDoc adds a document to a collection
import { db, auth } from "../config/firebase.js";

const Chat = (props) => {
  const { room } = props;
  const [newMessage, setNewMessage] = useState("");

  const messageRef = collection(db, "messages");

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
