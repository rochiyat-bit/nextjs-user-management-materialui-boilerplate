'use client';

import { Box, Typography, Paper, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter, useParams } from 'next/navigation';
import { useUser } from '@/lib/hooks/useUsers';
import { useUpdateUser } from '@/lib/hooks/useUserMutations';
import { UserForm } from '@/components/forms/UserForm';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ROUTES } from '@/lib/constants/routes';

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;

  const { data: user, isLoading } = useUser(userId);
  const updateUserMutation = useUpdateUser(userId);

  const handleSubmit = (data: any) => {
    updateUserMutation.mutate(data);
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user) {
    return (
      <Box>
        <Typography variant="h6">User not found</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push(ROUTES.USER_DETAIL(userId))}
        className="mb-4"
      >
        Back to User Details
      </Button>

      <Typography variant="h4" className="mb-6 font-bold">
        Edit User
      </Typography>

      <Paper className="p-6">
        <UserForm
          onSubmit={handleSubmit}
          defaultValues={user}
          isLoading={updateUserMutation.isPending}
          isEdit
        />
      </Paper>
    </Box>
  );
}
