import React from 'react'
import { Laptop, Github, Twitter, Linkedin, Mail } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark/80 border-t border-dark-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: About */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                <Laptop size={18} />
              </div>
              <span className="text-lg font-bold text-white">Ahmed Rabie Studio</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              استوديو متكامل لتصميم وتطوير مواقع الويب الاحترافية وتطبيقات الهواتف الذكية. نساعد الشركات على بناء هوية رقمية متميزة تسهم في نمو أعمالها.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-slate-400 hover:text-primary-400 transition-colors">الرئيسية</a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-primary-400 transition-colors">خدماتنا</a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-primary-400 transition-colors">أعمالنا</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-primary-400 transition-colors">اتصل بنا</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info & Socials */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">تواصل معنا</h4>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Mail size={16} />
              <span>info@ahmedrabie.com</span>
            </div>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400 transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Ahmed Rabie Studio. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-slate-300 transition-colors">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
