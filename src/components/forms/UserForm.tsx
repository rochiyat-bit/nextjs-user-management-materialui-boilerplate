'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
} from '@mui/material';
import { UserFormData, userSchema, updateUserSchema } from '@/lib/validators/userSchema';
import { User } from '@/types';
import { USER_ROLES, USER_STATUSES, ROLE_LABELS, STATUS_LABELS } from '@/lib/constants/roles';

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
  defaultValues?: Partial<User>;
  isLoading?: boolean;
  isEdit?: boolean;
}

export function UserForm({ onSubmit, defaultValues, isLoading = false, isEdit = false }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(isEdit ? updateUserSchema : userSchema),
    defaultValues: defaultValues || {
      email: '',
      firstName: '',
      lastName: '',
      password: '',
      role: 'user',
      status: 'active',
    },
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="First Name"
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
            {...register('firstName')}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Last Name"
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
            {...register('lastName')}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            error={!!errors.email}
            helperText={errors.email?.message}
            {...register('email')}
          />
        </Grid>

        {!isEdit && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Password"
              type="password"
              error={!!errors.password}
              helperText={errors.password?.message}
              {...register('password')}
            />
          </Grid>
        )}

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.role}>
            <InputLabel>Role</InputLabel>
            <Select
              label="Role"
              defaultValue={defaultValues?.role || 'user'}
              {...register('role')}
            >
              {Object.values(USER_ROLES).map((role) => (
                <MenuItem key={role} value={role}>
                  {ROLE_LABELS[role]}
                </MenuItem>
              ))}
            </Select>
            {errors.role && (
              <FormHelperText>{errors.role.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.status}>
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              defaultValue={defaultValues?.status || 'active'}
              {...register('status')}
            >
              {Object.values(USER_STATUSES).map((status) => (
                <MenuItem key={status} value={status}>
                  {STATUS_LABELS[status]}
                </MenuItem>
              ))}
            </Select>
            {errors.status && (
              <FormHelperText>{errors.status.message}</FormHelperText>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Avatar URL (optional)"
            error={!!errors.avatar}
            helperText={errors.avatar?.message}
            {...register('avatar')}
          />
        </Grid>
      </Grid>

      <Box className="flex gap-2 justify-end mt-6">
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isLoading}
          startIcon={isLoading && <CircularProgress size={20} />}
        >
          {isLoading ? 'Saving...' : isEdit ? 'Update User' : 'Create User'}
        </Button>
      </Box>
    </Box>
  );
}
