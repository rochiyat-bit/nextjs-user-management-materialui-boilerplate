'use client';

import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import { useAuthStore } from '@/store';
import { formatFullName } from '@/lib/utils/formatters';

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <Box>
      <Typography variant="h4" className="mb-6 font-bold">
        Dashboard
      </Typography>

      <Card className="mb-6">
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Welcome back, {user ? formatFullName(user.firstName, user.lastName) : 'User'}!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This is your dashboard overview. Navigate through the sidebar to manage users and access other features.
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Stats
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View your system statistics and metrics here.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Check recent system activities and updates.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Status
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Monitor system health and performance.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
