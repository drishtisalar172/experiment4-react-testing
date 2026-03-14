import React from "react";

function Dashboard({ loading, data }) {
  if (loading) return <p>Loading...</p>;
  if (!data) return <p>No Data</p>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>{data}</p>
    </div>
  );
}

export default Dashboard;