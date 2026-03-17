import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function AnalyticsSection() {
  // 📊 Bar Chart Data
  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Complaints",
        data: [120, 190, 300, 250, 220, 310],
        backgroundColor: "#0d6efd",
      },
    ],
  };

  // 🥧 Pie Chart Data
  const pieData = {
    labels: ["Resolved", "Pending", "In Progress"],
    datasets: [
      {
        data: [60, 25, 15],
        backgroundColor: ["#198754", "#ffc107", "#dc3545"],
      },
    ],
  };

  return (
    <div className="row g-4 mb-4">
      <div className="col-md-8">
        <div className="card bg-dark text-white shadow">
          <div className="card-body">
            <h5>Monthly Complaints Overview</h5>
            <Bar data={barData} />
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card bg-dark text-white shadow">
          <div className="card-body">
            <h5>Status Distribution</h5>
            <Pie data={pieData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsSection;
