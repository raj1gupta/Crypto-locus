import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Container, Typography } from '@mui/material';
import Carousel from './Carousel';

// Styled banner box
const BannerContainer = styled(Box)({
  backgroundImage: 'url(banner2.jpg)', // change this
  display: 'flex',
  flexDirection: "column",
  paddingTop: 25,
  justifyContent: 'space-around',
  alignItems: 'center',
  height: '400px',
  color: 'white',
});

const Banner = () => {
  return (
    <BannerContainer>
      <Container>
        <Typography
          variant="h3"
          sx={{ fontWeight: 'bold', textAlign: 'center', mb: 2 }}
        >
          Welcome to CryptoViewer
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{ textAlign: 'center', color: 'gold' }}
        >
          Track your favorite cryptocurrencies in real-time
        </Typography>
        <Carousel/>
      </Container>
    </BannerContainer>
  );
};

export default Banner;
