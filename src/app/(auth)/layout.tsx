import { Box, Container, Paper } from '@mui/material';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      className="flex items-center justify-center min-h-screen"
      sx={{ bgcolor: 'background.default' }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} className="p-8">
          {children}
        </Paper>
      </Container>
    </Box>
  );
}
