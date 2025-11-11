'use client';

import { Box, Typography, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { LoginForm } from '@/components/forms/LoginForm';
import { ROUTES } from '@/lib/constants/routes';

export default function LoginPage() {
  return (
    <Box>
      <Typography variant="h4" className="text-center mb-2 font-bold">
        Welcome Back
      </Typography>
      <Typography variant="body2" color="text.secondary" className="text-center mb-6">
        Sign in to your account to continue
      </Typography>

      <LoginForm />

      <Box className="mt-4 text-center">
        <Typography variant="body2">
          Don&apos;t have an account?{' '}
          <Link href={ROUTES.REGISTER} passHref legacyBehavior>
            <MuiLink className="font-medium">Register here</MuiLink>
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
