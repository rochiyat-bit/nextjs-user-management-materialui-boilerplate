import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';
import { ROUTES } from '@/lib/constants/routes';

export default function NotFound() {
  return (
    <Box
      className="flex items-center justify-center min-h-screen"
      sx={{ bgcolor: 'background.default' }}
    >
      <Container maxWidth="sm">
        <Box className="text-center">
          <Typography variant="h1" className="text-6xl font-bold mb-4">
            404
          </Typography>
          <Typography variant="h5" gutterBottom>
            Page Not Found
          </Typography>
          <Typography variant="body1" color="text.secondary" className="mb-4">
            The page you are looking for does not exist or has been moved.
          </Typography>
          <Link href={ROUTES.HOME} passHref legacyBehavior>
            <Button variant="contained">Go Home</Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
