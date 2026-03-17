import React from "react";

function StatsCards() {
  return (
    <div className="row g-4 mb-4">
      <div className="col-md-4">
        <div className="card text-white bg-primary shadow">
          <div className="card-body">
            <h5>Total Complaints</h5>
            <h2>12,450</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-white bg-warning shadow">
          <div className="card-body">
            <h5>Pending Cases</h5>
            <h2>2,140</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-white bg-success shadow">
          <div className="card-body">
            <h5>Resolved Cases</h5>
            <h2>8,320</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
