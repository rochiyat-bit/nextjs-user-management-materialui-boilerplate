'use client';

import { Box, Typography, Paper, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';
import { UserForm } from '@/components/forms/UserForm';
import { useCreateUser } from '@/lib/hooks/useUserMutations';
import { ROUTES } from '@/lib/constants/routes';

export default function CreateUserPage() {
  const router = useRouter();
  const createUserMutation = useCreateUser();

  const handleSubmit = (data: any) => {
    createUserMutation.mutate(data);
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push(ROUTES.USERS)}
        className="mb-4"
      >
        Back to Users
      </Button>

      <Typography variant="h4" className="mb-6 font-bold">
        Create New User
      </Typography>

      <Paper className="p-6">
        <UserForm
          onSubmit={handleSubmit}
          isLoading={createUserMutation.isPending}
        />
      </Paper>
    </Box>
  );
}
