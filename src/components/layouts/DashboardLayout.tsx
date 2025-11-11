'use client';

import { useState } from 'react';
import { Box, Toolbar, useMediaQuery, useTheme } from '@mui/material';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box className="flex min-h-screen">
      <Header onMenuClick={handleDrawerToggle} />

      {/* Desktop Sidebar */}
      <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
        <Sidebar open={true} onClose={() => {}} variant="permanent" />
      </Box>

      {/* Mobile Sidebar */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <Sidebar open={mobileOpen} onClose={handleDrawerToggle} variant="temporary" />
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        className="flex-1 flex flex-col"
        sx={{
          bgcolor: 'background.default',
          minHeight: '100vh',
        }}
      >
        <Toolbar /> {/* Spacer for fixed header */}
        <Box className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </Box>
      </Box>
    </Box>
  );
}
