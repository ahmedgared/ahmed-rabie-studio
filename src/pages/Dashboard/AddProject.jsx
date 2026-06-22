import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useProjects } from '../../hooks/useProjects'
import ProjectForm from '../../components/projects/ProjectForm'
import { Card } from '../../components/ui/Card'

function AddProject() {
  const { addProject } = useProjects()
  const navigate = useNavigate()

  const handleSubmit = async (projectData) => {
    try {
      await addProject(projectData)
      navigate('/admin/projects')
    } catch (err) {
      console.error('Failed to create project:', err)
    }
  }

  const handleCancel = () => {
    navigate('/admin/projects')
  }

  return (
    <div className="space-y-6 text-right max-w-2xl mx-auto">
      
      <div>
        <h2 className="text-2xl font-extrabold text-white">إضافة عمل جديد</h2>
        <p className="text-xs text-slate-500 mt-1">تعبئة الحقول لإضافة المشروع الجديد إلى معرض أعمال الموقع</p>
      </div>

      <Card className="bg-slate-900 border-slate-800">
        <ProjectForm 
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          mode="add"
        />
      </Card>

    </div>
  )
}

export default AddProject
