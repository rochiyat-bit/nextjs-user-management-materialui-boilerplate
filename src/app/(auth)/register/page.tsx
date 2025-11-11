'use client';

import { Box, Typography, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { ROUTES } from '@/lib/constants/routes';

export default function RegisterPage() {
  return (
    <Box>
      <Typography variant="h4" className="text-center mb-2 font-bold">
        Create Account
      </Typography>
      <Typography variant="body2" color="text.secondary" className="text-center mb-6">
        Sign up to get started with User Management
      </Typography>

      <RegisterForm />

      <Box className="mt-4 text-center">
        <Typography variant="body2">
          Already have an account?{' '}
          <Link href={ROUTES.LOGIN} passHref legacyBehavior>
            <MuiLink className="font-medium">Login here</MuiLink>
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
