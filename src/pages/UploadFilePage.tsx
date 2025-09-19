import React, { useState } from 'react';
import { Box, Typography, Button, Input, Alert } from '@mui/material';
import api from '../services/api';

const UploadFilePage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');
      await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`,
        },
      });
      setSuccess('File uploaded successfully.');
      setError(null);
    } catch (err) {
      setError('Failed to upload file.');
      setSuccess(null);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Upload File
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Input type="file" onChange={handleFileChange} />
      <Button variant="contained" onClick={handleUpload} sx={{ mt: 2 }}>
        Upload
      </Button>
    </Box>
  );
};

export default UploadFilePage;