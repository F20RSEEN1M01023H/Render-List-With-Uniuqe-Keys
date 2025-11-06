import React from "react";
import ListManager from "./components/ListManager";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center">
          Dynamic List with Unique Keys
        </h1>
        <ListManager />
      </div>
    </div>
  );
}
