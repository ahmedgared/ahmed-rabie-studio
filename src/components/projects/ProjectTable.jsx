import React, { useState } from 'react'
import { Edit3, Trash2, Search, Filter, FolderGit2 } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'

function ProjectTable({ projects, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Categories list derived from current projects + default ones
  const categories = ['All', 'Web Development', 'UI/UX Design', 'SEO Optimization', 'Mobile Application']

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-4 text-right">
      
      {/* Search & Filter Header */}
      <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-md">
        
        {/* Search */}
        <div className="w-full md:w-80">
          <Input
            placeholder="البحث عن مشروع بالاسم أو الوصف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={16} />}
            className="!space-y-0"
          />
        </div>

        {/* Filter Dropdown */}
        <div className="w-full md:w-64 flex items-center gap-2 justify-end">
          <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
            <Filter size={14} /> تصفية:
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 focus:border-primary-500 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none transition-colors duration-200"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'جميع التصنيفات' : cat}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Projects Table List */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
        {filteredProjects.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-500 font-semibold bg-slate-900/60">
                  <th className="p-4 w-[45%]">المشروع</th>
                  <th className="p-4 w-[20%]">التصنيف</th>
                  <th className="p-4 w-[20%]">التقنيات المستخدمة</th>
                  <th className="p-4 w-[15%] text-center">العمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-800/25 transition-colors">
                    
                    {/* Project Info */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={project.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'} 
                          alt={project.title} 
                          className="w-12 h-12 object-cover rounded-lg border border-slate-700 bg-slate-800"
                        />
                        <div className="max-w-[320px]">
                          <span className="font-bold text-white block truncate text-sm">{project.title}</span>
                          <p className="text-xs text-slate-500 truncate mt-0.5" title={project.description}>
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category Badge */}
                    <td className="p-4">
                      <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-full border border-slate-700/60">
                        {project.category || 'تطوير'}
                      </span>
                    </td>

                    {/* Tech Badges */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-[220px]">
                        {project.tech && project.tech.length > 0 ? (
                          project.tech.map((t, idx) => (
                            <span key={idx} className="bg-slate-950 text-slate-400 text-[10px] px-2 py-0.5 rounded border border-slate-800">
                              {t}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-600 text-xs">-</span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => onEdit(project)}
                          className="!p-2 hover:text-primary-400 hover:bg-slate-800"
                          title="تعديل المشروع"
                        >
                          <Edit3 size={15} />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => onDelete(project.id)}
                          className="!p-2 hover:text-red-400 hover:bg-slate-800"
                          title="حذف المشروع"
                        >
                          <Trash2 size={15} />
                        </Button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16">
            <FolderGit2 className="mx-auto text-slate-600 mb-3" size={40} />
            <p className="text-slate-400 font-semibold mb-1">لم يتم العثور على أي نتائج</p>
            <p className="text-xs text-slate-500">جرب البحث بكلمة أخرى أو تغيير تصفية التصنيف.</p>
          </div>
        )}
      </div>

    </div>
  )
}

export default ProjectTable
