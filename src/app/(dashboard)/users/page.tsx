'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { useRouter } from 'next/navigation';
import { useUsers } from '@/lib/hooks/useUsers';
import { useDeleteUser } from '@/lib/hooks/useUserMutations';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { UsersTable } from '@/components/tables/UsersTable';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ROUTES } from '@/lib/constants/routes';
import { USER_ROLES, USER_STATUSES } from '@/lib/constants/roles';
import { UserRole, UserStatus } from '@/types';

export default function UsersPage() {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | ''>('');
  const [statusFilter, setStatusFilter] = useState<UserStatus | ''>('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 500);

  const filters = useMemo(
    () => ({
      page: page + 1,
      limit: pageSize,
      search: debouncedSearch || undefined,
      role: roleFilter ? (roleFilter as UserRole) : undefined,
      status: statusFilter ? (statusFilter as UserStatus) : undefined,
    }),
    [page, pageSize, debouncedSearch, roleFilter, statusFilter]
  );

  const { data, isLoading } = useUsers(filters);
  const deleteUserMutation = useDeleteUser();

  const handleDeleteClick = (id: string) => {
    setUserToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (userToDelete) {
      deleteUserMutation.mutate(userToDelete);
      setDeleteDialogOpen(false);
      setUserToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setUserToDelete(null);
  };

  if (isLoading && !data) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <Box>
      <Box className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <Typography variant="h4" className="font-bold">
          Users Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => router.push(ROUTES.USER_CREATE)}
        >
          Add User
        </Button>
      </Box>

      <Paper className="p-4 mb-4">
        <Box className="flex flex-col md:flex-row gap-4">
          <TextField
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            select
            label="Role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as UserRole | '')}
            className="w-full md:w-40"
          >
            <MenuItem value="">All Roles</MenuItem>
            {Object.values(USER_ROLES).map((role) => (
              <MenuItem key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as UserStatus | '')}
            className="w-full md:w-40"
          >
            <MenuItem value="">All Statuses</MenuItem>
            {Object.values(USER_STATUSES).map((status) => (
              <MenuItem key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Paper>

      {data && data.users.length > 0 ? (
        <UsersTable
          users={data.users}
          loading={isLoading}
          total={data.total}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          onDelete={handleDeleteClick}
        />
      ) : (
        <EmptyState
          title="No users found"
          description="Start by adding your first user"
          action={{
            label: 'Add User',
            onClick: () => router.push(ROUTES.USER_CREATE),
          }}
        />
      )}

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        confirmText="Delete"
        confirmColor="error"
        isLoading={deleteUserMutation.isPending}
      />
    </Box>
  );
}
