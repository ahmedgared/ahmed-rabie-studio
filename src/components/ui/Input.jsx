import React from 'react'

function Input({
  label,
  error,
  icon,
  type = 'text',
  id,
  name,
  value,
  onChange,
  placeholder,
  className = '',
  ...props
}) {
  return (
    <div className={`space-y-1.5 w-full text-right ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-slate-300">
          {label}
        </label>
      )}
      <div className="relative rounded-xl shadow-sm">
        {icon && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
            {icon}
          </div>
        )}
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-slate-900 border ${
            error 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-slate-800 focus:border-primary-500'
          } rounded-xl ${
            icon ? 'pr-10' : 'px-4'
          } pl-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors duration-200 text-sm`}
          {...props}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

export default Input
