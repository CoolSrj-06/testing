import React from 'react';
import { Typography, Button, Paper } from '@mui/material';
import { keyframes } from '@emotion/react';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const HomePage: React.FC = () => {
  return (
    <Paper
      sx={{
        padding: 4,
        textAlign: 'center',
        animation: `${fadeIn} 1s ease-in-out`,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      }}
    >
      <Typography variant="h2" component="h1" gutterBottom sx={{ color: 'white', fontWeight: 'bold' }}>
        Welcome to Our Application
      </Typography>
      <Typography variant="h5" component="p" gutterBottom sx={{ color: 'white', mb: 4 }}>
        The best place to manage your data.
      </Typography>
      <Button variant="contained" size="large" sx={{ 
        background: 'white', 
        color: '#667eea', 
        '&:hover': {
          background: '#f0f0f0'
        }
      }}>
        Get Started
      </Button>
    </Paper>
  );
};

export default HomePage;
