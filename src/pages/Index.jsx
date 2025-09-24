import React, { useState } from 'react';
import EISLogin from '@/components/EISLogin';
import EISSidebar from '@/components/EISSidebar';
import EISDashboard from '@/components/EISDashboard';
import EISAttendance from '@/components/EISAttendance';
import EISTaskCompliance from '@/components/EISTaskCompliance';
import EISDivisionComparison from '@/components/EISDivisionComparison';
import EISExportReports from '@/components/EISExportReports';
import EISAdvancedAnalytics from '@/components/EISAdvancedAnalytics';
import EISUserManagement from '@/components/EISUserManagement';
import EISSystemSettings from '@/components/EISSystemSettings';

const Index = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <EISDashboard />;
      case 'attendance':
        return <EISAttendance />;
      case 'tasks':
        return <EISTaskCompliance />;
      case 'divisions':
        return <EISDivisionComparison />;
      case 'reports':
        return <EISExportReports />;
      case 'analytics':
        return <EISAdvancedAnalytics />;
      case 'users':
        return <EISUserManagement />;
      case 'settings':
        return <EISSystemSettings />;
      default:
        return <EISDashboard />;
    }
  };

  if (!user) {
    return <EISLogin onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-dashboard-bg">
      <EISSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userRole={user.role}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;