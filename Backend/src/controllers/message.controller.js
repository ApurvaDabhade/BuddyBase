import User from "../models/user.model.js";
import Message from "../models/message.model.js";

import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.SECRET_KEY || "my-secret-key"; 

// Encrypt before saving
function encryptMessage(message) {
  if (!message) return null;
  return CryptoJS.AES.encrypt(message, SECRET_KEY).toString();
}

// Decrypt safely (avoids crashes on old/plain messages)
function decryptMessage(encryptedMessage) {
  if (!encryptedMessage) return null;
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedMessage, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted || encryptedMessage; // fallback if decryption fails
  } catch (err) {
    console.error("Decrypt error:", err.message);
    return encryptedMessage; // fallback
  }
}

export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    let messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

    // Decrypt before sending
    messages = messages.map(msg => ({
      ...msg.toObject(),
      text: msg.text ? decryptMessage(msg.text) : null,
    }));

    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessages controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const sendMessage = async (req, res) => {
  try {
    let { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    if (text) {
      text = encryptMessage(text);
    }

    let imageUrl;
    if (image) {
      // Upload base64 image to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    await newMessage.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", {
        ...newMessage.toObject(),
        text: text ? decryptMessage(text) : null,
      });
    }

    // return decrypted text in API
    res.status(201).json({
      ...newMessage.toObject(),
      text: decryptMessage(newMessage.text),
    });
  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};