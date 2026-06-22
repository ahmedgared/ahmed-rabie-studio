import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Home, Calendar } from 'lucide-react'

function Navbar({ onMenuClick }) {
  const location = useLocation()
  
  const getPageTitle = () => {
    const path = location.pathname
    if (path === '/admin') return 'لوحة التحكم / الرئيسية'
    if (path === '/admin/projects') return 'لوحة التحكم / إدارة المشاريع'
    if (path === '/admin/projects/add') return 'لوحة التحكم / إضافة مشروع'
    if (path.includes('/admin/projects/edit')) return 'لوحة التحكم / تعديل مشروع'
    if (path === '/admin/settings') return 'لوحة التحكم / الإعدادات'
    return 'لوحة التحكم'
  }

  const formattedDate = new Date().toLocaleDateString('ar-EG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <header className="h-20 bg-slate-900/40 border-b border-slate-800/60 px-4 md:px-8 flex items-center justify-between z-30">
      
      {/* Mobile Toggle & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 focus:outline-none"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-sm md:text-base font-bold text-white leading-tight">
            {getPageTitle()}
          </h1>
          <p className="text-[10px] text-slate-500 hidden sm:block">نظام إدارة المحتوى الاستوديوي</p>
        </div>
      </div>

      {/* Right widgets */}
      <div className="flex items-center gap-4">
        
        {/* Date */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-slate-800/60">
          <Calendar size={14} className="text-slate-500" />
          <span>{formattedDate}</span>
        </div>

        {/* Back to site icon button */}
        <Link
          to="/"
          className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-800 transition-colors"
          title="الذهاب للموقع"
        >
          <Home size={14} />
          <span className="hidden sm:inline">عرض الموقع</span>
        </Link>

      </div>

    </header>
  )
}

export default Navbar
