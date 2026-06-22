import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FolderGit2, Layers, PlusCircle, ArrowLeft, ShieldAlert } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import { Card, CardHeader, CardBody } from '../../components/ui/Card'
import Button from '../../components/ui/Button'

function DashboardHome() {
  const { projects, loading } = useProjects()
  const navigate = useNavigate()

  // Calculate some analytics
  const totalProjects = projects.length
  const uniqueCategories = new Set(projects.map(p => p.category)).size
  
  // Get all tech tags
  const allTechs = projects.reduce((acc, current) => {
    if (current.tech && Array.isArray(current.tech)) {
      current.tech.forEach(t => acc.add(t))
    }
    return acc
  }, new Set())
  const totalTechs = allTechs.size

  // Get top 3 recent projects
  const recentProjects = projects.slice(0, 3)

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="text-slate-400 text-sm">جاري تحميل البيانات...</span>
      </div>
    )
  }

  return (
    <div className="space-y-8 text-right">
      
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-slate-900 to-primary-950/40 border-primary-500/20 p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary-600/5 rounded-full blur-2xl"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs font-semibold px-3 py-1 rounded-full">
            <ShieldAlert size={12} />
            <span>لوحة SaaS الإدارية</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">مرحباً بك في لوحة تحكم Ahmed Rabie Studio</h2>
          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
            من هنا يمكنك إدارة معرض الأعمال الخاص بموقعك، إضافة وتعديل وحذف المشاريع المعروضة، وضبط إعدادات الهوية الرقمية للاستوديو بشكل فوري.
          </p>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        {/* Stat 1 */}
        <Card className="p-6 flex items-center justify-between border-slate-800 bg-slate-900">
          <div>
            <span className="text-xs text-slate-500 block mb-1">إجمالي الأعمال</span>
            <span className="text-3xl font-black text-white">{totalProjects}</span>
          </div>
          <div className="bg-primary-500/10 p-3 rounded-xl text-primary-400">
            <FolderGit2 size={24} />
          </div>
        </Card>

        {/* Stat 2 */}
        <Card className="p-6 flex items-center justify-between border-slate-800 bg-slate-900">
          <div>
            <span className="text-xs text-slate-500 block mb-1">تنوع التصنيفات</span>
            <span className="text-3xl font-black text-white">{uniqueCategories}</span>
          </div>
          <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-400">
            <Layers size={24} />
          </div>
        </Card>

        {/* Stat 3 */}
        <Card className="p-6 flex items-center justify-between border-slate-800 bg-slate-900">
          <div>
            <span className="text-xs text-slate-500 block mb-1">التقنيات المستخدمة</span>
            <span className="text-3xl font-black text-white">{totalTechs}</span>
          </div>
          <div className="bg-amber-500/10 p-3 rounded-xl text-amber-400">
            <PlusCircle size={24} />
          </div>
        </Card>

      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Projects List (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">آخر الأعمال المضافة</h3>
            <Link to="/admin/projects" className="text-xs text-primary-400 hover:text-primary-300 font-semibold transition-colors">
              عرض الكل
            </Link>
          </div>

          <div className="space-y-4">
            {recentProjects.length > 0 ? (
              recentProjects.map(project => (
                <Card key={project.id} className="p-4 hover:border-slate-700/60 transition-colors bg-slate-900/60">
                  <div className="flex items-center gap-4">
                    <img 
                      src={project.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'} 
                      alt={project.title} 
                      className="w-14 h-14 object-cover rounded-lg border border-slate-700/60 flex-shrink-0"
                    />
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white text-sm block truncate">{project.title}</span>
                        <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full border border-slate-700/60 flex-shrink-0">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs truncate mt-1">{project.description}</p>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center text-slate-500 text-sm">
                لا توجد مشاريع مضافة حالياً.
              </Card>
            )}
          </div>
        </div>

        {/* Quick Actions (1 Col) */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">إجراءات سريعة</h3>
          <Card className="p-6 bg-slate-900 flex flex-col gap-4">
            
            <Button
              onClick={() => navigate('/admin/projects/add')}
              className="w-full justify-between"
              icon={<PlusCircle size={18} />}
            >
              إضافة عمل جديد للمعرض
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate('/admin/projects')}
              className="w-full justify-between"
              icon={<FolderGit2 size={18} />}
            >
              إدارة وتعديل المشاريع الحالية
            </Button>

            <Link
              to="/"
              className="flex items-center justify-between bg-slate-950 hover:bg-slate-800/80 text-slate-300 hover:text-white px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2">
                <ArrowLeft size={16} />
                <span>عرض الموقع التعريفي</span>
              </div>
            </Link>

          </Card>
        </div>

      </div>

    </div>
  )
}

export default DashboardHome
