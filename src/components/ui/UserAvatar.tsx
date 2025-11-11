import { Avatar } from '@mui/material';
import { getInitials } from '@/lib/utils/formatters';

interface UserAvatarProps {
  firstName: string;
  lastName: string;
  avatar?: string;
  size?: number;
}

export function UserAvatar({ firstName, lastName, avatar, size = 40 }: UserAvatarProps) {
  const initials = getInitials(firstName, lastName);

  return (
    <Avatar
      src={avatar}
      alt={`${firstName} ${lastName}`}
      sx={{ width: size, height: size }}
    >
      {initials}
    </Avatar>
  );
}
