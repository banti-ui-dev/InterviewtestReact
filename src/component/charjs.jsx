import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function Chartjs() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Revenue 2026",
        data: [120, 200, 150, 170, 220],
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  return (
    <>
      <div style={{ width: "600px", margin: "50px 0" }}>
        <h4>Chart using Chart JS</h4>
        <Bar data={data} />
      </div>      
    </>
  );
}

