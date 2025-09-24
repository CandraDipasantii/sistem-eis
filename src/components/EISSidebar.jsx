import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  Building2, 
  Calendar, 
  CheckSquare, 
  FileText, 
  Home, 
  LogOut, 
  Settings, 
  TrendingUp, 
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard Eksekutif',
    icon: <Home className="w-4 h-4" />,
    roles: ['executive', 'admin']
  },
  {
    id: 'attendance',
    label: 'Analisis Kehadiran',
    icon: <Calendar className="w-4 h-4" />,
    roles: ['executive', 'admin']
  },
  {
    id: 'tasks',
    label: 'Kepatuhan Tugas',
    icon: <CheckSquare className="w-4 h-4" />,
    roles: ['executive', 'admin']
  },
  {
    id: 'divisions',
    label: 'Perbandingan Divisi',
    icon: <Users className="w-4 h-4" />,
    roles: ['executive', 'admin']
  },
  {
    id: 'reports',
    label: 'Ekspor Laporan',
    icon: <FileText className="w-4 h-4" />,
    roles: ['executive', 'admin']
  },
  {
    id: 'analytics',
    label: 'Analisis Lanjutan',
    icon: <TrendingUp className="w-4 h-4" />,
    roles: ['executive', 'admin'],
    badge: 'Pro'
  },
  {
    id: 'users',
    label: 'Manajemen Pengguna',
    icon: <Users className="w-4 h-4" />,
    roles: ['admin']
  },
  {
    id: 'settings',
    label: 'Pengaturan Sistem',
    icon: <Settings className="w-4 h-4" />,
    roles: ['admin']
  }
];

const EISSidebar = ({ activeTab, onTabChange, userRole, onLogout }) => {
  const filteredMenuItems = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <div className="w-64 bg-dashboard-sidebar text-dashboard-sidebar-foreground h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg">EIS</h1>
            <p className="text-xs text-dashboard-sidebar-foreground/70">
              Executive Information System
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {filteredMenuItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className={cn(
              "w-full justify-start text-left h-11 px-3 font-medium",
              "hover:bg-white/10 transition-colors",
              activeTab === item.id 
                ? "bg-primary text-white shadow-md" 
                : "text-dashboard-sidebar-foreground/90"
            )}
            onClick={() => onTabChange(item.id)}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center space-x-3">
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </div>
              {item.badge && (
                <Badge variant="secondary" className="text-xs">
                  {item.badge}
                </Badge>
              )}
            </div>
          </Button>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-white/10">
        <div className="mb-3 p-3 bg-white/5 rounded-lg">
          <div className="text-sm font-medium">
            {userRole === 'executive' ? 'Eksekutif' : 'Administrator'}
          </div>
          <div className="text-xs text-dashboard-sidebar-foreground/70">
            Aktif sejak hari ini
          </div>
        </div>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-dashboard-sidebar-foreground/90 hover:bg-white/10"
          onClick={onLogout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          Keluar Sistem
        </Button>
      </div>
    </div>
  );
};

export default EISSidebar;
