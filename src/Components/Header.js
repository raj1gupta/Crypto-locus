import React from 'react';
import {
  AppBar,
  createTheme,
  Toolbar,
  Typography,
  Container,
  Select,
  MenuItem,
  ThemeProvider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CryptoState } from '../CryptoContext';

const Header = () => {
  const navigate = useNavigate();
  const {currency, setCurrency} = CryptoState()
  console.log(currency)

  const darkTheme = createTheme({
    palette: {
      primary: { main: '#fff' },
      mode: 'dark', // ✅ correct property
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <AppBar color="transparent" position="static">
        <Container>
          <Toolbar>
            <Typography
              onClick={() => navigate("/")}
              variant="h5"
              sx={{
                flex: 1,
                color: 'gold',
                fontFamily: 'Montserrat',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              CryptoViewer
            </Typography>

            <Select
              variant="outlined"
              defaultValue="USD"
              sx={{
                width: 100,
                height: 40,
                marginLeft: 2,
                color: 'white',
                '.MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
                '.MuiSvgIcon-root': { color: 'white' }, // arrow color
              }}
              value={currency}
              onChange={(e)=> setCurrency(e.target.value)}
            >
              <MenuItem value="USD">USD</MenuItem>
              <MenuItem value="INR">INR</MenuItem>
            </Select>
          </Toolbar>
        </Container>
      </AppBar>
    </ThemeProvider>
  );
};

export default Header;
