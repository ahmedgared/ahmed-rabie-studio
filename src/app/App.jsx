import React from 'react'
import { BrowserRouter as Router, useRoutes } from 'react-router-dom'
import { ProjectProvider } from '../context/ProjectContext'
import { routesConfig } from './routes'

function AppRoutes() {
  const element = useRoutes(routesConfig)
  return element
}

function App() {
  return (
    <ProjectProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ProjectProvider>
  )
}

export default App
