import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FolderGit2, 
  PlusCircle, 
  Settings as SettingsIcon, 
  LogOut, 
  ArrowRight, 
  Laptop,
  X
} from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate()
  const { projects } = useProjects()

  const links = [
    { to: '/admin', end: true, label: 'لوحة التحكم', icon: <LayoutDashboard size={18} /> },
    { to: '/admin/projects', end: false, label: 'إدارة المشاريع', icon: <FolderGit2 size={18} />, count: true },
    { to: '/admin/projects/add', end: false, label: 'إضافة مشروع', icon: <PlusCircle size={18} /> },
    { to: '/admin/settings', end: false, label: 'الإعدادات', icon: <SettingsIcon size={18} /> }
  ]

  const activeClass = 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
  const inactiveClass = 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Core */}
      <aside className={`
        fixed inset-y-0 right-0 z-50 w-64 bg-slate-900 border-l border-slate-800/80 flex flex-col transition-transform duration-300 md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        
        {/* Header / Logo */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-2 rounded-xl text-white">
              <Laptop size={20} />
            </div>
            <span className="font-bold text-lg font-sans">أحمد ربيع ستوديو</span>
          </div>
          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsOpen(false)}
            className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow p-4 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                ${isActive ? activeClass : inactiveClass}
              `}
            >
              <div className="flex items-center gap-3">
                {link.icon}
                <span>{link.label}</span>
              </div>
              {link.count && projects.length > 0 && (
                <span className="text-[10px] bg-slate-800 text-slate-300 border border-slate-700/50 px-2 py-0.5 rounded-full">
                  {projects.length}
                </span>
              )}
            </NavLink>
          ))}

          <div className="pt-4 border-t border-slate-800/60 my-4"></div>

          {/* Quick exit */}
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 transition-all duration-200"
          >
            <ArrowRight size={18} />
            <span>العودة للموقع الرئيسي</span>
          </NavLink>
        </nav>

        {/* Footer logout */}
        <div className="p-4 border-t border-slate-800/60">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-950/40 hover:text-red-400 text-slate-300 py-2.5 rounded-xl text-xs font-semibold border border-slate-700/40 hover:border-red-900/30 transition-all duration-300"
          >
            <LogOut size={14} />
            <span>خروج من اللوحة</span>
          </button>
        </div>

      </aside>
    </>
  )
}

export default Sidebar
