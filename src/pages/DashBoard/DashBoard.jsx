import React from "react";

export default function Dashboard() {
  const styles = {
    container: {
      padding: "30px",
      background: "linear-gradient(135deg, #f5f7fa, #e4e7ec)",
      borderRadius: "16px",
      margin: "20px",
    },
    title: {
      fontSize: "34px",
      fontWeight: "700",
      color: "#1a1a1a",
    },
    subtitle: {
      fontSize: "15px",
      color: "#555",
      marginTop: "10px",
    },
  };

  return (
    <div>
      <div style={styles.container}>
        <h1 style={styles.title}>Hello Admin 👋</h1>
        <p style={styles.subtitle}>
          Welcome back! You’re all set. Here’s your dashboard overview.
        </p>
      </div>
    </div>
  );
}