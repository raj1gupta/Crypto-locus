import React from "react";
import { Box } from "@mui/material";

const SelectButton = ({ children, selected, onClick }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        border: "1px solid gold",
        borderRadius: "5px",
        padding: "10px 20px",
        cursor: "pointer",
        backgroundColor: selected ? "gold" : "transparent",
        color: selected ? "black" : "gold",
        fontWeight: selected ? 700 : 500,
        "&:hover": {
          backgroundColor: "gold",
          color: "black",
        },
        textAlign: "center",
        transition: "all 0.3s ease",
      }}
    >
      {children}
    </Box>
  );
};

export default SelectButton;
