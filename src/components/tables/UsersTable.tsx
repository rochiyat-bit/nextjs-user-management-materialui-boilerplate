'use client';

import { useState } from 'react';
import {
  DataGrid,
  GridColDef,
  GridRenderCellParams,
  GridRowParams,
} from '@mui/x-data-grid';
import { Box, IconButton, Tooltip, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useRouter } from 'next/navigation';
import { User } from '@/types';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { StatusChip } from '@/components/ui/StatusChip';
import { formatFullName, formatDateTime } from '@/lib/utils/formatters';
import { ROUTES } from '@/lib/constants/routes';
import { ROLE_LABELS } from '@/lib/constants/roles';

interface UsersTableProps {
  users: User[];
  loading: boolean;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onDelete: (id: string) => void;
}

export function UsersTable({
  users,
  loading,
  total,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onDelete,
}: UsersTableProps) {
  const router = useRouter();

  const columns: GridColDef[] = [
    {
      field: 'user',
      headerName: 'User',
      width: 250,
      renderCell: (params: GridRenderCellParams<User>) => (
        <Box className="flex items-center gap-2">
          <UserAvatar
            firstName={params.row.firstName}
            lastName={params.row.lastName}
            avatar={params.row.avatar}
            size={32}
          />
          <Box>
            <div className="font-medium">
              {formatFullName(params.row.firstName, params.row.lastName)}
            </div>
            <div className="text-xs text-gray-500">{params.row.email}</div>
          </Box>
        </Box>
      ),
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 130,
      renderCell: (params: GridRenderCellParams<User>) => (
        <Chip label={ROLE_LABELS[params.row.role]} size="small" variant="outlined" />
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params: GridRenderCellParams<User>) => (
        <StatusChip status={params.row.status} />
      ),
    },
    {
      field: 'createdAt',
      headerName: 'Created At',
      width: 180,
      renderCell: (params: GridRenderCellParams<User>) => (
        <span>{formatDateTime(params.row.createdAt)}</span>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams<User>) => (
        <Box className="flex gap-1">
          <Tooltip title="View">
            <IconButton
              size="small"
              onClick={() => router.push(ROUTES.USER_DETAIL(params.row.id))}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              onClick={() => router.push(ROUTES.USER_EDIT(params.row.id))}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(params.row.id)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={users}
        columns={columns}
        loading={loading}
        pagination
        paginationMode="server"
        rowCount={total}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => {
          if (model.page !== page) {
            onPageChange(model.page);
          }
          if (model.pageSize !== pageSize) {
            onPageSizeChange(model.pageSize);
          }
        }}
        pageSizeOptions={[10, 25, 50, 100]}
        disableRowSelectionOnClick
        sx={{
          '& .MuiDataGrid-cell:focus': {
            outline: 'none',
          },
          '& .MuiDataGrid-row:hover': {
            cursor: 'pointer',
          },
        }}
      />
    </Box>
  );
}
