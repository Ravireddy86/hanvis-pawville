
import React from "react";

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f8f6",
      fontFamily: "Arial, sans-serif",
      color: "#183c35"
    }}>
      <header style={{
        background: "#003b3b",
        color: "white",
        padding: "24px"
      }}>
        <h1>🐾 Hanvi's Pawville</h1>
        <p>Animal Care & Veterinary Clinic</p>
      </header>

      <main style={{padding: "24px"}}>
        <h2>Welcome to Hanvi's Pawville</h2>
        <p>Your pet's health is our priority.</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "16px"
        }}>
          {["Appointments", "Pet Records", "Doctors", "Clinic Services"].map(item => (
            <div key={item} style={{
              background: "white",
              padding: "24px",
              borderRadius: "14px",
              boxShadow: "0 2px 8px #0001"
            }}>
              <h3>{item}</h3>
              <p>Manage {item.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
