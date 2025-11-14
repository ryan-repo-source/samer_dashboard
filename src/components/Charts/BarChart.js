import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = () => {
  const data = {
    labels: ["LABORE", "ADIPISC", "TEMNPOR", "LABORE"],
    datasets: [
      {
        label: "Primary",
        data: [400, 600, 300, 500],
        backgroundColor: "rgba(0, 110, 230, 1)",
        borderRadius: 5,
        barThickness: 10,
        categoryPercentage: 0.6,
        barPercentage: 0.8
      },
      {
        label: "Secondary",
        data: [300, 400, 200, 400],
        backgroundColor: "rgba(0, 110, 230, 0.3)",
        borderRadius: 5,
        barThickness: 10,
        categoryPercentage: 0.6,
        barPercentage: 0.8
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 700
      }
    }
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;
