import React from "react";

function Dashboard({ user, setPage }) {
  function logout() {
    setPage("login");
  }

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p className="welcome">Welcome, {user?.username} 🎉</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
