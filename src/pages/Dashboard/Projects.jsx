import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import ProjectTable from '../../components/projects/ProjectTable'
import { Card, CardHeader, CardBody } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

function Projects() {
  const { projects, loading, deleteProject } = useProjects()
  const navigate = useNavigate()

  const handleEdit = (project) => {
    navigate(`/admin/projects/edit/${project.id}`)
  }

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا العمل نهائياً من قاعدة البيانات؟')) {
      try {
        await deleteProject(id)
      } catch (err) {
        console.error('Failed to delete project:', err)
      }
    }
  }

  return (
    <div className="space-y-6 text-right">
      
      {/* Top section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">إدارة المشاريع</h2>
          <p className="text-xs text-slate-500 mt-1">تعديل وحذف وإضافة الأعمال المعروضة في الموقع التعريفي</p>
        </div>
        <Button 
          onClick={() => navigate('/admin/projects/add')}
          icon={<Plus size={16} />}
          className="w-full sm:w-auto"
        >
          إضافة مشروع جديد
        </Button>
      </div>

      {/* Loading state spinner */}
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] space-y-4">
          <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-slate-400 text-sm">جاري التحديث...</span>
        </div>
      ) : (
        /* Reusable table component */
        <ProjectTable 
          projects={projects}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

    </div>
  )
}

export default Projects
