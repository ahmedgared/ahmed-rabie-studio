import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'
import { Code2, Palette, Search, ArrowLeft, Send, Sparkles, CheckCircle2 } from 'lucide-react'

function Home() {
  const [projects, setProjects] = useState([])
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    // Load projects from localStorage
    const loadProjects = () => {
      const saved = localStorage.getItem('ars_projects')
      if (saved) {
        setProjects(JSON.parse(saved))
      }
    }
    loadProjects()
    
    // Listen for storage changes in case of admin updates in other tabs
    window.addEventListener('storage', loadProjects)
    return () => window.removeEventListener('storage', loadProjects)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errors = {}
    if (!formData.name.trim()) errors.name = 'الرجاء إدخال الاسم'
    if (!formData.email.trim()) {
      errors.email = 'الرجاء إدخال البريد الإلكتروني'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'البريد الإلكتروني غير صالح'
    }
    if (!formData.message.trim()) errors.message = 'الرجاء كتابة رسالتك'
    return errors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      
      // Clear success notification after 5s
      setTimeout(() => setSubmitSuccess(false), 5000)
    }, 1500)
  }

  const services = [
    {
      icon: <Code2 className="text-primary-500" size={32} />,
      title: 'Web Development',
      titleAr: 'تطوير مواقع الويب',
      desc: 'بناء مواقع وتطبيقات ويب سريعة جداً وتفاعلية متوافقة مع جميع الأجهزة والمنصات باستخدام أحدث التقنيات مثل React و Node.js.'
    },
    {
      icon: <Palette className="text-emerald-500" size={32} />,
      title: 'UI/UX Design',
      titleAr: 'تصميم الواجهات وتجربة المستخدم',
      desc: 'تصميم واجهات مستخدم جذابة وتجربة مستخدم سلسة ومبتكرة تركز على تحويل الزوار إلى عملاء دائمين لعلامتك التجارية.'
    },
    {
      icon: <Search className="text-amber-500" size={32} />,
      title: 'SEO Optimization',
      titleAr: 'تهيئة محركات البحث SEO',
      desc: 'تحسين بنية ومحتوى موقعك الإلكتروني ليتصدر النتائج الأولى في محركات البحث وجلب زوار مستهدفين بشكل طبيعي ومجاني.'
    }
  ]

  return (
    <div className="min-h-screen bg-dark flex flex-col selection:bg-primary-600 selection:text-white relative overflow-x-hidden">
      
      {/* Decorative Blur Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] left-[-20%] w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none"></div>

      <Navbar />

      {/* 1. Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left/Main Content */}
            <div className="lg:col-span-7 space-y-8 text-right z-10">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs font-semibold">
                <Sparkles size={14} />
                <span>الإبداع والاحترافية الرقمية</span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight font-sans">
                نصنع <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-primary-500 to-blue-500">مواقع احترافية</span> للشركات
              </h1>

              {/* Description */}
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                استوديو متطور يساعد الشركات الناشئة والمؤسسات الكبرى على بناء مواقع ويب مذهلة، تطبيقات برمجية فريدة، وتصميمات استثنائية تنقل علامتكم التجارية للمستقبل الرقمي.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-start">
                <a 
                  href="#contact" 
                  className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                >
                  <span>ابدأ مشروعك</span>
                  <ArrowLeft size={18} />
                </a>
                <a 
                  href="#projects" 
                  className="border border-slate-700 hover:border-slate-500 hover:bg-dark-hover text-slate-300 hover:text-white font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 text-center"
                >
                  شاهد أعمالنا
                </a>
              </div>

              {/* Trust Info */}
              <div className="pt-4 flex items-center gap-6 border-t border-slate-800/80 max-w-md justify-start">
                <div>
                  <span className="block text-2xl font-bold text-white">+50</span>
                  <span className="text-xs text-slate-500">مشروع مكتمل</span>
                </div>
                <div className="h-8 w-px bg-slate-800"></div>
                <div>
                  <span className="block text-2xl font-bold text-white">99%</span>
                  <span className="text-xs text-slate-500">نسبة رضا العملاء</span>
                </div>
              </div>
            </div>

            {/* Hero Right/Visual Mockup */}
            <div className="lg:col-span-5 relative z-10 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-tr from-primary-600 to-indigo-600 p-[1px] shadow-2xl shadow-primary-500/20">
                <div className="w-full h-full bg-dark/90 rounded-3xl p-6 flex flex-col justify-between overflow-hidden relative">
                  
                  {/* Decorative mesh */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                  
                  {/* Pseudo dashboard layout */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="bg-slate-800/80 text-[10px] text-slate-500 px-3 py-1 rounded-md">ahmedrabie.studio</div>
                  </div>

                  <div className="space-y-4 my-auto">
                    <div className="h-6 w-3/4 bg-slate-800 rounded-md animate-pulse"></div>
                    <div className="space-y-2">
                      <div className="h-3 w-full bg-slate-800/60 rounded-md"></div>
                      <div className="h-3 w-5/6 bg-slate-800/60 rounded-md"></div>
                      <div className="h-3 w-4/5 bg-slate-800/60 rounded-md"></div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 w-24 bg-primary-600/40 border border-primary-500/30 rounded-md"></div>
                      <div className="h-8 w-20 bg-slate-800 rounded-md"></div>
                    </div>
                  </div>

                  <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-xs text-slate-500">
                    <span>Performance: 100%</span>
                    <span>Secure SSL</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Services Section */}
      <section id="services" className="py-24 border-t border-dark-border bg-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-base font-bold text-primary-500 uppercase tracking-widest">خدماتنا المتميزة</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">حلول رقمية مبتكرة لتطوير عملك</p>
            <div className="h-1.5 w-16 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-dark-card border border-dark-border/40 p-8 rounded-2xl shadow-xl hover:shadow-primary-600/5 hover:border-primary-500/30 transition-all duration-300 flex flex-col space-y-6 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center shadow-inner border border-slate-700/50">
                  {service.icon}
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase font-mono">{service.title}</span>
                  <h3 className="text-xl font-bold text-white">{service.titleAr}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Projects Section */}
      <section id="projects" className="py-24 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-base font-bold text-primary-500 uppercase tracking-widest">معرض أعمالنا</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">آخر المشاريع التي قمنا بتنفيذها</p>
            <div className="h-1.5 w-16 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          {/* Dynamic Grid */}
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-dark-card border border-dark-border/40 rounded-2xl max-w-md mx-auto">
              <p className="text-slate-400 font-semibold mb-2">لا توجد مشاريع مضافة حالياً.</p>
              <p className="text-xs text-slate-500">قم بزيارة لوحة التحكم لإضافة مشاريع جديدة وعرضها هنا.</p>
            </div>
          )}

        </div>
      </section>

      {/* 4. Contact Section */}
      <section id="contact" className="py-24 border-t border-dark-border bg-dark/50 bg-grid-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-base font-bold text-primary-500 uppercase tracking-widest">تواصل معنا</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">دعنا نتحدث عن مشروعك القادم</p>
            <div className="h-1.5 w-16 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          {/* Form */}
          <div className="bg-dark-card border border-dark-border/40 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
            
            {/* Subtle background details */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/5 rounded-full blur-xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/5 rounded-full blur-2xl"></div>

            {submitSuccess ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-2">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-bold text-white">تم إرسال رسالتك بنجاح!</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                  شكراً لتواصلك مع Ahmed Rabie Studio. سنقوم بمراجعة طلبك والتواصل معك في أقرب وقت ممكن.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-300">الاسم الكامل</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-900 border ${formErrors.name ? 'border-red-500' : 'border-slate-800 focus:border-primary-500'} rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors duration-200`}
                      placeholder="أحمد ربيع"
                    />
                    {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-300">البريد الإلكتروني</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-900 border ${formErrors.email ? 'border-red-500' : 'border-slate-800 focus:border-primary-500'} rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors duration-200`}
                      placeholder="name@company.com"
                    />
                    {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                  </div>

                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-300">تفاصيل المشروع</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-900 border ${formErrors.message ? 'border-red-500' : 'border-slate-800 focus:border-primary-500'} rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none transition-colors duration-200 resize-none`}
                    placeholder="اكتب هنا تفاصيل مشروعك أو فكرتك التي تود منا تنفيذها..."
                  ></textarea>
                  {formErrors.message && <p className="text-red-500 text-xs mt-1">{formErrors.message}</p>}
                </div>

                {/* Submit button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary-600 hover:bg-primary-500 disabled:bg-primary-700 text-white font-bold text-base py-4 rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send size={18} className={isSubmitting ? 'animate-pulse' : ''} />
                  <span>{isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}</span>
                </button>

              </form>
            )}

          </div>
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default Home
