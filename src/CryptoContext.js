import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the context
export const Crypto = createContext();

const CryptoContext = ({ children }) => {
  const [currency, setCurrency] = useState("USD"); // example state
  const [symbol, setSymbol] = useState("₹");
  useEffect(()=>{
        if(currency == "INR") setSymbol("₹");
        else if(currency === "USD") setSymbol("$");
  }, [currency]);

  return (
    <Crypto.Provider value={{ currency, setCurrency, symbol }}>
      {children}
    </Crypto.Provider>
  );
};

export default CryptoContext;
export const CryptoState=()=>{
    return useContext(Crypto)
}