import { Box, CircularProgress } from '@mui/material';

interface LoadingSpinnerProps {
  size?: number;
  fullScreen?: boolean;
}

export function LoadingSpinner({ size = 40, fullScreen = false }: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <Box
        className="flex items-center justify-center min-h-screen"
        sx={{ bgcolor: 'background.default' }}
      >
        <CircularProgress size={size} />
      </Box>
    );
  }

  return (
    <Box className="flex items-center justify-center p-8">
      <CircularProgress size={size} />
    </Box>
  );
}
