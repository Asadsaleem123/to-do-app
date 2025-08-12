import React, { useEffect, useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./App.css";

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from "firebase/firestore";

// Your Firebase config with fixed storageBucket (must end with .appspot.com)
const firebaseConfig = {
  apiKey: "AIzaSyCcLE0Afbi0SqgZjFk1R6LvI7OGIjAB2sw",
  authDomain: "my-todo-app-36184.firebaseapp.com",
  projectId: "my-todo-app-36184",
  storageBucket: "my-todo-app-36184.appspot.com",
  messagingSenderId: "446013390621",
  appId: "1:446013390621:web:6bc522bd5630d5c4e9ebf4",
  measurementId: "G-MFJ46VS5NT",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function App() {
  const [Todos, setTodos] = useState([]);

  useEffect(() => {
    // Create a query to order todos by createdAt timestamp descending
    const q = query(collection(db, "todos"), orderBy("createdAt", "desc"));

    // Subscribe to realtime updates
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTodos(todosData);
    });

    return () => unsubscribe(); // Clean up on unmount
  }, []);

  // Add todo with createdAt timestamp
  const addTodo = async (text) => {
    await addDoc(collection(db, "todos"), {
      text,
      completed: false,
      createdAt: new Date(),
    });
  };

  // Delete todo by doc ID
  const delTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  // Toggle todo completed status
  const toggleTodo = async (id) => {
    const todo = Todos.find((t) => t.id === id);
    if (!todo) return;

    const todoRef = doc(db, "todos", id);
    await updateDoc(todoRef, { completed: !todo.completed });
  };

  return (
    <div>
      <h1>A simple todolist App</h1>
      <AddTodo addTodo={addTodo} />
      <TodoList todos={Todos} delTodo={delTodo} toggleTodo={toggleTodo} />
    </div>
  );
}
