'use client';

import { useEffect } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <Box
      className="flex items-center justify-center min-h-screen"
      sx={{ bgcolor: 'background.default' }}
    >
      <Container maxWidth="sm">
        <Box className="text-center">
          <ErrorOutlineIcon
            sx={{ fontSize: 64, color: 'error.main', mb: 2 }}
          />
          <Typography variant="h4" gutterBottom>
            Something went wrong!
          </Typography>
          <Typography variant="body1" color="text.secondary" className="mb-4">
            {error.message || 'An unexpected error occurred'}
          </Typography>
          <Button variant="contained" onClick={reset}>
            Try again
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
