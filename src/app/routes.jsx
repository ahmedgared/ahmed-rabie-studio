import React from 'react'
import { Navigate } from 'react-router-dom'

// Layouts
import DashboardLayout from '../layouts/DashboardLayout'

// Pages
import Home from '../pages/Home'
import DashboardHome from '../pages/Dashboard/DashboardHome'
import Projects from '../pages/Dashboard/Projects'
import AddProject from '../pages/Dashboard/AddProject'
import EditProject from '../pages/Dashboard/EditProject'
import Settings from '../pages/Dashboard/Settings'

// A simple mock authentication protection guard for Enterprise scaling
function ProtectedRoute({ children }) {
  // Mock login check - can easily be tied to actual token check (e.g., localStorage.getItem('token'))
  const isAuthenticated = true 

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

export const routesConfig = [
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardHome />
      },
      {
        path: 'projects',
        element: <Projects />
      },
      {
        path: 'projects/add',
        element: <AddProject />
      },
      {
        path: 'projects/edit/:id',
        element: <EditProject />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  },
  // Fallback redirection
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]
