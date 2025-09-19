// App.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

const App = () => {
  const [comments, setComments] = useState([
    { id: "1", user: "Remate", text: "Hii ate Good evening!" },
    { id: "2", user: "Inoc", text: "Hii Gail mzta !" },
  ]);
  const [chatMessages, setChatMessages] = useState([
    { id: "1", sender: "Rosee", text: "Hey, how are you?" },
    { id: "2", sender: "You", text: "I'm good, thanks!" },
  ]);

  const [newComment, setNewComment] = useState("");
  const [newChatMessage, setNewChatMessage] = useState("");

  // Add a new comment
  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setComments([
      ...comments,
      { id: Date.now().toString(), user: "You", text: newComment },
    ]);
    setNewComment("");
  };

  // Add a new chat message
  const handleSendMessage = () => {
    if (newChatMessage.trim() === "") return;
    setChatMessages([
      ...chatMessages,
      { id: Date.now().toString(), sender: "You", text: newChatMessage },
    ]);
    setNewChatMessage("");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Comment Section */}
      <Text style={styles.title}>💬 Comments</Text>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.commentItem}>
            <Text style={styles.commentUser}>{item.user}:</Text>
            <Text style={styles.commentText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a comment..."
          value={newComment}
          onChangeText={setNewComment}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddComment}>
          <Text style={styles.buttonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Chatbox */}
      <Text style={styles.title}>💬 Chatbox</Text>
      <FlatList
        data={chatMessages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.chatBubble,
              item.sender === "You"
                ? styles.chatBubbleRight
                : styles.chatBubbleLeft,
            ]}
          >
            <Text style={styles.chatSender}>{item.sender}</Text>
            <Text style={styles.chatText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={newChatMessage}
          onChangeText={setNewChatMessage}
        />
        <TouchableOpacity style={styles.button} onPress={handleSendMessage}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "rgba(255,0,0,0.3)",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  commentItem: {
    flexDirection: "row",
    marginBottom: 8,
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
  },
  commentUser: {
    fontWeight: "bold",
    marginRight: 5,
  },
  commentText: {
    flex: 1,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#fff",
  },
  button: {
    marginLeft: 8,
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  chatBubble: {
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
    maxWidth: "70%",
  },
  chatBubbleLeft: {
    backgroundColor: "blue",
    alignSelf: "flex-start",
  },
  chatBubbleRight: {
    backgroundColor: "gray",
    alignSelf: "flex-end",
  },
  chatSender: {
    fontWeight: "bold",
    marginBottom: 3,
    color: "#333",
  },
  chatText: {
    color: "#fff",
  },
});

export default App;