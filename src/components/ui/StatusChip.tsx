import { Chip } from '@mui/material';
import { UserStatus } from '@/types';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/constants/roles';

interface StatusChipProps {
  status: UserStatus;
  size?: 'small' | 'medium';
}

export function StatusChip({ status, size = 'small' }: StatusChipProps) {
  return (
    <Chip
      label={STATUS_LABELS[status]}
      color={STATUS_COLORS[status] as any}
      size={size}
    />
  );
}
