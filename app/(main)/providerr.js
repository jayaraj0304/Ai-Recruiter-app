// app/dashboard/providerr.js
import React from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from './_components/AppSidebar';
import WelcomeContainer from './dashboard/_components/WelcomeContainer';

function DashboardProvider({ children }) {
  return (
    // ❌ Remove the Provider wrapper from here
    <SidebarProvider> {/* Only sidebar provider */}
      <AppSidebar />
      <div className="w-full p-10">
        <WelcomeContainer />
        {children}
      </div>
    </SidebarProvider>
  );
}

export default DashboardProvider;