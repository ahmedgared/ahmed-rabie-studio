import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import Toast from '../components/ui/Toast'
import { useProjects } from '../hooks/useProjects'

function DashboardLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const { toast } = useProjects()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans selection:bg-primary-600 selection:text-white">
      
      {/* Sidebar - fixed on desktop, drawer on mobile */}
      <Sidebar 
        isOpen={mobileSidebarOpen} 
        setIsOpen={setMobileSidebarOpen} 
      />

      {/* Main Content Pane */}
      <div className="flex-grow flex flex-col min-w-0 md:pl-0">
        
        {/* Top Navbar */}
        <Navbar onMenuClick={() => setMobileSidebarOpen(true)} />

        {/* Content Body */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>

      </div>

      {/* Floating Notifications System */}
      {toast && <Toast message={toast.message} type={toast.type} />}

    </div>
  )
}

export default DashboardLayout
