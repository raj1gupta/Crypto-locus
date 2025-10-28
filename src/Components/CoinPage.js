import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CryptoState } from "../CryptoContext";
import { SingleCoin } from "../config/api";
import CoinInfo from "./Banner/CoinInfo";
import { styled } from "@mui/material/styles";
import { Typography, LinearProgress } from "@mui/material";

// Styled container
const Container = styled("div")(({ theme }) => ({
  display: "flex",
   // Tablet and below
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      alignItems: "center",
    },

    // Mobile
    [theme.breakpoints.down("sm")]: {
      alignItems: "flex-start",
      padding: "10px",
    },

    // Extra small phones
    [theme.breakpoints.down("xs")]: {
      alignItems: "center",
      textAlign: "center",
    },
}));

const Sidebar = styled("div")(({ theme }) => ({
  width: "30%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginTop: 25,
  borderRight: "2px solid grey",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    borderRight: "none",
  },
}));

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState();
  const { currency, symbol } = CryptoState();

  const fetchCoin = async () => {
    const { data } = await axios.get(SingleCoin(id));
    setCoin(data);
  };

  useEffect(() => {
    fetchCoin();
  }, []);

  if (!coin) return <LinearProgress style={{ backgroundColor: "gold" }} />;

  return (
    <Container>
      <Sidebar>
        <img
          src={coin.image.large}
          alt={coin.name}
          height="200"
          style={{ marginBottom: 20 }}
        />
        <Typography variant="h3" style={{ fontWeight: "bold", marginBottom: 20 }}>
          {coin.name}
        </Typography>
        <Typography
          variant="subtitle1"
          style={{
            width: "100%",
            fontFamily: "Montserrat",
            padding: 25,
            textAlign: "justify",
          }}
          dangerouslySetInnerHTML={{ __html: coin.description.en.split(". ")[0] }}
        />
        <div style={{ alignSelf: "start", paddingLeft: 25 }}>
          <Typography variant="h5" style={{ fontWeight: "bold" }}>
            Rank: {coin.market_cap_rank}
          </Typography>
          <Typography variant="h5" style={{ fontWeight: "bold" }}>
            Current Price: {symbol}{" "}
            {coin.market_data.current_price[currency.toLowerCase()].toLocaleString()}
          </Typography>
          <Typography variant="h5" style={{ fontWeight: "bold" }}>
            Market Cap: {symbol}{" "}
            {coin.market_data.market_cap[currency.toLowerCase()]
              .toString()
              .slice(0, -6)}
            M
          </Typography>
        </div>
      </Sidebar>

      {/* Chart Section */}
      <CoinInfo coin={coin} />
    </Container>
  );
};

export default CoinPage;
