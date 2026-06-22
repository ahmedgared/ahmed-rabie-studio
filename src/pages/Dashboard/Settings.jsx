import React, { useState } from 'react'
import { Card, CardHeader, CardBody, CardFooter } from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { Shield, Sparkles, Database } from 'lucide-react'

function Settings() {
  const [studioName, setStudioName] = useState('Ahmed Rabie Studio')
  const [contactEmail, setContactEmail] = useState('info@ahmedrabie.com')
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    }, 1000)
  }

  return (
    <div className="space-y-6 text-right max-w-2xl mx-auto">
      
      <div>
        <h2 className="text-2xl font-extrabold text-white">إعدادات لوحة التحكم</h2>
        <p className="text-xs text-slate-500 mt-1">تعديل تفاصيل الهوية البصرية وإعدادات النظام</p>
      </div>

      <form onSubmit={handleSave}>
        <Card className="bg-slate-900 border-slate-800">
          
          <CardHeader>
            <h3 className="font-bold text-white text-base">بيانات الاستوديو العامة</h3>
          </CardHeader>

          <CardBody className="space-y-6">
            
            {saveSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
                <span>تم حفظ التغييرات بنجاح!</span>
              </div>
            )}

            {/* Studio Title */}
            <Input
              label="اسم الاستوديو (Logo text)"
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              icon={<Sparkles size={18} />}
            />

            {/* Email */}
            <Input
              label="البريد الإلكتروني للتواصل"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              icon={<Shield size={18} />}
            />

            {/* Database stats */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-3">
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1.5 justify-end">
                <span>وضع التخزين الحالي</span> <Database size={14} className="text-primary-500" />
              </span>
              <div className="flex justify-between items-center text-xs">
                <span className="bg-primary-600/10 border border-primary-500/30 text-primary-400 px-2 py-0.5 rounded">نشط</span>
                <span className="text-slate-400 font-mono">browser.localStorage</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                يتم تخزين جميع البيانات محلياً في المتصفح الخاص بك. يمكنك ترقية لوحة التحكم وربطها بقاعدة بيانات سحابية (Firebase/SQL) بسهولة لاحقاً.
              </p>
            </div>

          </CardBody>

          <CardFooter>
            <Button
              type="submit"
              isLoading={isSaving}
              className="px-8"
            >
              حفظ التغييرات
            </Button>
          </CardFooter>

        </Card>
      </form>

    </div>
  )
}

export default Settings
