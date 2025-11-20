import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { Card } from "@mui/material";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const BarChart = ({ title, data }) => {
  return (
    <Card
      sx={{
        height: "100%",
        p: 2,
      }}
    >
      <Bar
        height={300}
        data={{
          labels: data.labels,
          datasets: [
            {
              backgroundColor: "#0f4ca1",
              label: title,
              data: data.data,
              borderWidth: 1,
            },
          ],
        }}
        options={{
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        }}
      />
    </Card>
  );
};

export default BarChart;
