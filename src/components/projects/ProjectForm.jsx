import React, { useState, useEffect } from 'react'
import { FileText, Tag, Layers, Link as LinkIcon, Image as ImageIcon } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'

function ProjectForm({ initialData, onSubmit, onCancel, mode = 'add' }) {
  const [project, setProject] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    image: '',
    tech: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (initialData) {
      setProject({
        title: initialData.title || '',
        description: initialData.description || '',
        category: initialData.category || 'Web Development',
        image: initialData.image || '',
        tech: Array.isArray(initialData.tech) ? initialData.tech.join(', ') : (initialData.tech || '')
      })
    }
  }, [initialData])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setProject(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errs = {}
    if (!project.title.trim()) errs.title = 'الرجاء إدخال عنوان العمل'
    if (!project.description.trim()) errs.description = 'الرجاء كتابة وصف للعمل'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validateForm()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(project)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6 text-right">
      
      {/* Title */}
      <Input
        label="عنوان المشروع *"
        id="title"
        name="title"
        value={project.title}
        onChange={handleInputChange}
        error={errors.title}
        icon={<FileText size={18} />}
        placeholder="مثال: متجر إلكتروني حديث"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Category */}
        <div className="space-y-1.5 w-full">
          <label htmlFor="category" className="block text-sm font-semibold text-slate-300">التصنيف</label>
          <div className="relative">
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
              <Tag size={18} />
            </div>
            <select 
              id="category"
              name="category"
              value={project.category}
              onChange={handleInputChange}
              className="w-full bg-slate-900 border border-slate-800 focus:border-primary-500 rounded-xl pr-10 pl-4 py-3 text-slate-100 focus:outline-none transition-colors duration-200 text-sm appearance-none"
            >
              <option value="Web Development">Web Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="SEO Optimization">SEO Optimization</option>
              <option value="Mobile Application">Mobile Application</option>
            </select>
          </div>
        </div>

        {/* Tech Stack */}
        <Input
          label="التقنيات المستخدمة (مفصولة بفاصلة)"
          id="tech"
          name="tech"
          value={project.tech}
          onChange={handleInputChange}
          icon={<Layers size={18} />}
          placeholder="React, Tailwind CSS, Node.js"
        />

      </div>

      {/* Image URL & Live Preview */}
      <div className="space-y-4">
        <Input
          label="رابط صورة المشروع"
          id="image"
          name="image"
          type="url"
          value={project.image}
          onChange={handleInputChange}
          icon={<LinkIcon size={18} />}
          placeholder="https://images.unsplash.com/..."
        />

        {/* Live Preview Window */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center min-h-[140px] text-center">
          {project.image ? (
            <div className="space-y-2 w-full">
              <span className="text-[10px] text-slate-500 font-semibold block">معاينة مباشرة للصورة</span>
              <img 
                src={project.image} 
                alt="Preview" 
                className="max-h-28 object-cover rounded-lg border border-slate-800 mx-auto"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
                }}
              />
            </div>
          ) : (
            <div className="text-slate-600 space-y-1">
              <ImageIcon className="mx-auto" size={32} />
              <span className="text-xs">سيتم استخدام صورة افتراضية في حال ترك الحقل فارغاً</span>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1.5 text-right">
        <label htmlFor="description" className="block text-sm font-semibold text-slate-300">
          وصف المشروع تفصيلياً *
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={project.description}
          onChange={handleInputChange}
          className={`w-full bg-slate-900 border ${
            errors.description ? 'border-red-500' : 'border-slate-800 focus:border-primary-500'
          } rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors duration-200 text-sm resize-none`}
          placeholder="تحدث بالتفصيل عن المشكلة التي قمت بحلها، مراحل التصميم والتطوير، والنتائج النهائية التي تحققت..."
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-2">
        <Button 
          type="submit" 
          isLoading={isSubmitting}
          className="flex-grow py-3.5"
        >
          {mode === 'add' ? 'إضافة المشروع' : 'تحديث البيانات'}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          className="px-6 py-3.5 font-semibold"
        >
          إلغاء
        </Button>
      </div>

    </form>
  )
}

export default ProjectForm
