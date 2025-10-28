import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Homepage from './Components/Homepage';
import CoinPage from './Components/CoinPage';
import { Box } from '@mui/material';

function App() {
  return (
    <BrowserRouter>
      <Box
        sx={{
          backgroundColor: '#14161a',
          color: 'white',
          minHeight: '100vh',
        }}
      >
        <Header />
        <Routes>
          <Route path='/' Component={Homepage} />
          <Route path='/coins/:id' Component={CoinPage} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
