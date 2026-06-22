import React from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'

function Toast({ message, type = 'success' }) {
  if (!message) return null

  const bgColors = {
    success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    error: 'bg-red-500/10 border-red-500/30 text-red-400'
  }

  const icons = {
    success: <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />,
    error: <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
  }

  return (
    <div className={`fixed bottom-6 left-6 z-50 max-w-sm border p-4 rounded-2xl flex items-center gap-3 shadow-2xl backdrop-blur-md animate-slide-up ${bgColors[type]}`}>
      {icons[type]}
      <p className="text-sm font-semibold text-right leading-relaxed">{message}</p>
    </div>
  )
}

export default Toast
