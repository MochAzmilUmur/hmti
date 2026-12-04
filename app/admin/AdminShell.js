'use client';

import { useState } from 'react';
import Sidebar from '../../components/admin/Sidebar';

export default function AdminShell({ children, session }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-paper-2 overflow-hidden">
      {/* Sidebar Desktop */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar session={session} />
      </div>

      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="fixed inset-0 bg-overlay" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-50">
            <Sidebar session={session} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-paper border-b border-rule px-4 md:px-6 py-4 flex items-center justify-between flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-muted hover:text-ink-2"
          >
            <svg aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="hidden md:block" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-brand-ink text-sm font-bold">
              {session?.nama?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-ink-2 leading-tight">{session?.nama || 'Admin'}</p>
              <p className="text-xs text-muted capitalize">{session?.role || 'admin'}</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
