import React, { createContext, useState, useEffect } from 'react'
import { storage } from '../utils/storage'

export const ProjectContext = createContext()

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Toast Notification state
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    // Auto remove toast after 4s
    setTimeout(() => {
      setToast(null)
    }, 4000)
  }

  const fetchProjects = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await storage.getProjects()
      setProjects(data)
    } catch (err) {
      setError('فشل في جلب المشاريع من الذاكرة.')
      showToast('خطأ في تحميل المشاريع', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const addProject = async (projectData) => {
    setLoading(true)
    try {
      const newProj = await storage.addProject(projectData)
      setProjects(prev => [newProj, ...prev])
      showToast('تم إضافة المشروع بنجاح!', 'success')
      return newProj
    } catch (err) {
      showToast(err.message || 'فشل إضافة المشروع', 'error')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const updateProject = async (projectData) => {
    setLoading(true)
    try {
      const updatedProj = await storage.updateProject(projectData)
      setProjects(prev => prev.map(p => p.id === projectData.id ? { ...p, ...updatedProj } : p))
      showToast('تم تحديث المشروع بنجاح!', 'success')
      return updatedProj
    } catch (err) {
      showToast(err.message || 'فشل تحديث المشروع', 'error')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteProject = async (id) => {
    try {
      await storage.deleteProject(id)
      setProjects(prev => prev.filter(p => p.id !== id))
      showToast('تم حذف المشروع بنجاح!', 'success')
    } catch (err) {
      showToast(err.message || 'فشل حذف المشروع', 'error')
      throw err
    }
  }

  return (
    <ProjectContext.Provider value={{
      projects,
      loading,
      error,
      toast,
      showToast,
      addProject,
      updateProject,
      deleteProject,
      refreshProjects: fetchProjects
    }}>
      {children}
    </ProjectContext.Provider>
  )
}
