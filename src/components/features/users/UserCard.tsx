import { Card, CardContent, Typography, Box, IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useRouter } from 'next/navigation';
import { User } from '@/types';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { StatusChip } from '@/components/ui/StatusChip';
import { formatFullName, formatRelativeTime } from '@/lib/utils/formatters';
import { ROUTES } from '@/lib/constants/routes';
import { ROLE_LABELS } from '@/lib/constants/roles';

interface UserCardProps {
  user: User;
  onDelete: (id: string) => void;
}

export function UserCard({ user, onDelete }: UserCardProps) {
  const router = useRouter();

  return (
    <Card>
      <CardContent>
        <Box className="flex items-start justify-between mb-4">
          <Box className="flex items-center gap-3">
            <UserAvatar
              firstName={user.firstName}
              lastName={user.lastName}
              avatar={user.avatar}
              size={56}
            />
            <Box>
              <Typography variant="h6">
                {formatFullName(user.firstName, user.lastName)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
            </Box>
          </Box>
          <StatusChip status={user.status} />
        </Box>

        <Box className="space-y-2 mb-4">
          <Typography variant="body2">
            <strong>Role:</strong> {ROLE_LABELS[user.role]}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Joined {formatRelativeTime(user.createdAt)}
          </Typography>
        </Box>

        <Box className="flex gap-1 justify-end">
          <Tooltip title="View">
            <IconButton
              size="small"
              onClick={() => router.push(ROUTES.USER_DETAIL(user.id))}
            >
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              onClick={() => router.push(ROUTES.USER_EDIT(user.id))}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => onDelete(user.id)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
}
