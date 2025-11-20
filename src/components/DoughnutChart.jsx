import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Card } from "@mui/material";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ data }) => {
  return (
    <Card sx={{ height: "100%", p: 2 }}>
      <Doughnut
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              align: "center",
            },
          },
        }}
        data={{
          labels: data.labels,
          datasets: [
            {
              backgroundColor: ["#0f4ca1", "#ffcb09", "#3BC14A"],
              label: "Total Lalin / Shift",
              data: data.data,
              borderWidth: 1,
            },
          ],
        }}
      />
    </Card>
  );
};

export default DoughnutChart;
