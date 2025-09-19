import React, { useState, useEffect } from 'react';
import { Box, Typography, List, ListItem, ListItemText, CircularProgress, Alert } from '@mui/material';
import api from '../services/api';

interface FileItem {
  id: string;
  name: string;
  size: number;
  is_public: boolean;
}

const ListFilesPage: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await api.get('/files', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        setFiles(response.data);
      } catch (_err) {
        setError('Failed to fetch files');
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        My Files
      </Typography>
      <List>
        {files.map((file) => (
          <ListItem key={file.id}>
            <ListItemText
              primary={file.name}
              secondary={`Size: ${file.size} bytes - ${file.is_public ? 'Public' : 'Private'}`}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default ListFilesPage;
