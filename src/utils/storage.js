const STORAGE_KEY = 'ars_projects'

const initialProjects = [
  {
    id: '1',
    title: 'منصة إي-كومرس متكاملة',
    description: 'تصميم وتطوير متجر إلكتروني حديث للبيع بالتجزئة، متكامل بالكامل مع بوابات دفع سريعة ولوحة تحكم شاملة لإدارة المنتجات والمبيعات.',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    tech: ['React', 'Tailwind CSS', 'Node.js']
  },
  {
    id: '2',
    title: 'تطبيق حجوزات طبي احترافي',
    description: 'تصميم واجهة وتجربة المستخدم (UI/UX) لعيادات طبية متميزة تسهل على المرضى حجز المواعيد ومتابعة ملفاتهم الطبية.',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    tech: ['Figma', 'UI/UX Design', 'Prototyping']
  },
  {
    id: '3',
    title: 'موقع تعريفي لشركة عقارية كبرى',
    description: 'تطوير موقع عقاري سريع الاستجابة ومهيأ لمحركات البحث (SEO) لزيادة المبيعات وعرض العقارات الفاخرة بطرق تفاعلية.',
    category: 'SEO Optimization',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tech: ['Vite', 'SEO Optimization', 'Analytics']
  }
]

// Simulate network latency (300ms) for professional loading state experience
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

export const storage = {
  async getProjects() {
    await delay()
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProjects))
        return initialProjects
      }
      return JSON.parse(data)
    } catch (error) {
      console.error('Error fetching projects from localStorage:', error)
      return initialProjects
    }
  },

  async addProject(project) {
    await delay(500)
    try {
      const projects = await this.getProjects()
      const newProject = {
        ...project,
        id: Date.now().toString(),
        tech: Array.isArray(project.tech) 
          ? project.tech 
          : project.tech.split(',').map(t => t.trim()).filter(t => t !== '')
      }
      const updated = [newProject, ...projects]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return newProject
    } catch (error) {
      console.error('Error adding project to localStorage:', error)
      throw new Error('فشل إضافة المشروع')
    }
  },

  async updateProject(project) {
    await delay(500)
    try {
      const projects = await this.getProjects()
      const techArray = Array.isArray(project.tech)
        ? project.tech
        : project.tech.split(',').map(t => t.trim()).filter(t => t !== '')
        
      const updated = projects.map(p => {
        if (p.id === project.id) {
          return {
            ...p,
            ...project,
            tech: techArray
          }
        }
        return p
      })
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return project
    } catch (error) {
      console.error('Error updating project in localStorage:', error)
      throw new Error('فشل تحديث بيانات المشروع')
    }
  },

  async deleteProject(id) {
    await delay(400)
    try {
      const projects = await this.getProjects()
      const updated = projects.filter(p => p.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return true
    } catch (error) {
      console.error('Error deleting project from localStorage:', error)
      throw new Error('فشل حذف المشروع')
    }
  }
}
