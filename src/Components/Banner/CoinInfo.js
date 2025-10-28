import React, { useState, useEffect } from "react";
import axios from "axios";
import { CryptoState } from "../../CryptoContext";
import { HistoricalChart, CoinList } from "../../config/api";
import {
  CircularProgress,
  createTheme,
  ThemeProvider,
  Box,
} from "@mui/material";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Legend,
  Tooltip,
} from "chart.js";
import { chartDays } from "../../config/data";
import SelectButton from "../SelectButton";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

const CoinInfo = ({ coin }) => {
  const [historicData, setHistoricData] = useState(null);
  const [days, setDays] = useState(1);
  const { currency } = CryptoState();

  // const fetchHistoricData = async () => {
  //   try {
  //     const { data } = await axios.get(HistoricalChart(coin.id, days, currency));
  //     setHistoricData(data.prices);
  //   } catch (error) {
  //     console.error("Error fetching historical data:", error);
  //   }
  // };

  const fetchHistoricData = async () => {
    try {
      const { data } = await axios.get(HistoricalChart(coin.id, days, currency));
      setHistoricData(data.prices);
    } catch (error) {
      console.error("Error fetching data:", error);
      setHistoricData(null);
      alert("⚠️ CoinGecko API is currently busy. Please try again in a few seconds!");
    }
  };


  useEffect(() => {
    let timeout;

    timeout = setTimeout(() => {
      if (coin?.id) fetchHistoricData();
    }, 500); // delay 0.5s to avoid rapid requests

    return () => clearTimeout(timeout);
  }, [coin, days, currency]);


  const darkTheme = createTheme({
    palette: {
      mode: "dark",
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          width: { xs: "100%", md: "75%" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          mt: { xs: 0, md: 3 },
          p: { xs: 2, md: 5 },
        }}
        //     height: 450px;
    // width: 900px;
      >
        {!historicData ? (
          <CircularProgress style={{ color: "gold" }} size={250} thickness={1} />
        ) : (
          <div style={{ width: "100%", maxWidth: "950px", height: "550px" }}>
  <Line
    data={{
      labels: historicData.map((coin) => {
        let date = new Date(coin[0]);
        let time =
          date.getHours() > 12
            ? `${date.getHours() - 12}:${date.getMinutes()} PM`
            : `${date.getHours()}:${date.getMinutes()} AM`;

        return days === 1 ? time : date.toLocaleDateString();
      }),
      datasets: [
        {
          data: historicData.map((coin) => coin[1]),
          label: `Price (Past ${days} Days) in ${currency}`,
          borderColor: "#EEBC1D",
          tension: 0.3, // smooth line
        },
      ],
    }}
    options={{
      elements: {
        point: {
          radius: 2,
        },
      },
      plugins: {
        legend: {
          display: true,
        },
        tooltip: {
          enabled: true,
          mode: "index",
          intersect: false,
        },
      },
      interaction: {
        mode: "nearest",
        intersect: false,
      },
      responsive: true,
      maintainAspectRatio: true, // ✅ keep natural aspect ratio
    }}
  />
</div>

        )}
           <div
  style={{
    display: "flex",
    marginTop: 20,
    justifyContent: "space-around",
    width: "100%",
    flexWrap: "wrap",
    gap: "10px",
  }}
>
  {chartDays.map((day) => (
    <SelectButton
      key={day.value}
      onClick={() => setDays(day.value)}
      selected={day.value === days}
    >
      {day.label}
    </SelectButton>
  ))}
</div>

      </Box>
    </ThemeProvider>
  );
};

export default CoinInfo;
