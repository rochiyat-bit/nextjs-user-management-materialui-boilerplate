'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Divider,
  Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useRouter, useParams } from 'next/navigation';
import { useUser } from '@/lib/hooks/useUsers';
import { useDeleteUser } from '@/lib/hooks/useUserMutations';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { StatusChip } from '@/components/ui/StatusChip';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { formatFullName, formatDateTime } from '@/lib/utils/formatters';
import { ROUTES } from '@/lib/constants/routes';
import { ROLE_LABELS } from '@/lib/constants/roles';

export default function UserDetailPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const { data: user, isLoading } = useUser(userId);
  const deleteUserMutation = useDeleteUser();

  const handleDelete = () => {
    deleteUserMutation.mutate(userId, {
      onSuccess: () => {
        router.push(ROUTES.USERS);
      },
    });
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
        onClick={() => router.push(ROUTES.USERS)}
        className="mb-4"
      >
        Back to Users
      </Button>

      <Paper className="p-6">
        <Box className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <Box className="flex items-center gap-4">
            <UserAvatar
              firstName={user.firstName}
              lastName={user.lastName}
              avatar={user.avatar}
              size={80}
            />
            <Box>
              <Typography variant="h4" className="font-bold">
                {formatFullName(user.firstName, user.lastName)}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {user.email}
              </Typography>
            </Box>
          </Box>
          <Box className="flex gap-2">
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => router.push(ROUTES.USER_EDIT(userId))}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteDialogOpen(true)}
            >
              Delete
            </Button>
          </Box>
        </Box>

        <Divider className="my-6" />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Email
            </Typography>
            <Typography variant="body1">{user.email}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Role
            </Typography>
            <Chip label={ROLE_LABELS[user.role]} variant="outlined" />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Status
            </Typography>
            <StatusChip status={user.status} size="medium" />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Created At
            </Typography>
            <Typography variant="body1">{formatDateTime(user.createdAt)}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Updated At
            </Typography>
            <Typography variant="body1">{formatDateTime(user.updatedAt)}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              User ID
            </Typography>
            <Typography variant="body1" className="font-mono">
              {user.id}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteDialogOpen(false)}
        confirmText="Delete"
        confirmColor="error"
        isLoading={deleteUserMutation.isPending}
      />
    </Box>
  );
}
