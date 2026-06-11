'use client';

import { useState, useEffect } from 'react';
import AdminLoginPage from '@/components/admin/AdminLoginPage';
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if admin is authenticated by trying to fetch stats
    fetch('/api/admin/stats')
      .then((res) => {
        if (res.ok) {
          setIsAuthenticated(true);
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-ink text-rice">
        <p className="text-sm text-paper/50">加载中...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-ink" style={{ fontFamily: "'Noto Sans SC', 'Inter', sans-serif" }}>
        <AdminLoginPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink" style={{ fontFamily: "'Noto Sans SC', 'Inter', sans-serif" }}>
      <AdminDashboard />
    </div>
  );
}
