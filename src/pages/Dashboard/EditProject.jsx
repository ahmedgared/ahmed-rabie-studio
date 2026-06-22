import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProjects } from '../../hooks/useProjects'
import ProjectForm from '../../components/projects/ProjectForm'
import { Card } from '../../components/ui/Card'

function EditProject() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects, updateProject, loading } = useProjects()
  const [projectToEdit, setProjectToEdit] = useState(null)

  useEffect(() => {
    if (projects.length > 0) {
      const match = projects.find(p => p.id === id)
      if (match) {
        setProjectToEdit(match)
      } else {
        // Redirection if project is not found
        navigate('/admin/projects')
      }
    }
  }, [id, projects, navigate])

  const handleSubmit = async (projectData) => {
    try {
      await updateProject({ ...projectData, id })
      navigate('/admin/projects')
    } catch (err) {
      console.error('Failed to update project:', err)
    }
  }

  const handleCancel = () => {
    navigate('/admin/projects')
  }

  if (loading || !projectToEdit) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] space-y-4">
        <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="text-slate-400 text-sm">جاري تحميل بيانات العمل...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6 text-right max-w-2xl mx-auto">
      
      <div>
        <h2 className="text-2xl font-extrabold text-white">تعديل بيانات العمل</h2>
        <p className="text-xs text-slate-500 mt-1">تحديث الحقول والبيانات الخاصة بهذا المشروع المختار</p>
      </div>

      <Card className="bg-slate-900 border-slate-800">
        <ProjectForm 
          initialData={projectToEdit}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          mode="edit"
        />
      </Card>

    </div>
  )
}

export default EditProject
