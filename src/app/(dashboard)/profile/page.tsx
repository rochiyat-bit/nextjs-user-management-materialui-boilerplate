'use client';

import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Chip,
} from '@mui/material';
import { useAuthStore } from '@/store';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { StatusChip } from '@/components/ui/StatusChip';
import { formatFullName, formatDateTime } from '@/lib/utils/formatters';
import { ROLE_LABELS } from '@/lib/constants/roles';

export default function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) {
    return (
      <Box>
        <Typography variant="h6">Please log in to view your profile</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" className="mb-6 font-bold">
        My Profile
      </Typography>

      <Paper className="p-6">
        <Box className="flex items-center gap-4 mb-6">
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

        <Divider className="my-6" />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              First Name
            </Typography>
            <Typography variant="body1">{user.firstName}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Last Name
            </Typography>
            <Typography variant="body1">{user.lastName}</Typography>
          </Grid>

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
              Member Since
            </Typography>
            <Typography variant="body1">{formatDateTime(user.createdAt)}</Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
