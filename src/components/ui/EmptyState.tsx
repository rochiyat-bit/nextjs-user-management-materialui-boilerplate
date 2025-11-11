import { Box, Typography, Button } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: React.ReactNode;
}

export function EmptyState({
  title = 'No data found',
  description = 'There are no items to display',
  action,
  icon,
}: EmptyStateProps) {
  return (
    <Box className="flex flex-col items-center justify-center py-12 px-4">
      <Box className="mb-4 text-gray-400">
        {icon || <InboxIcon sx={{ fontSize: 64 }} />}
      </Box>
      <Typography variant="h6" className="mb-2 text-center">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="mb-4 text-center">
        {description}
      </Typography>
      {action && (
        <Button variant="contained" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </Box>
  );
}
