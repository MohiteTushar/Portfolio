import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiEye, FiEdit2, FiFileText, FiImage, FiCode } from 'react-icons/fi'
import { defaultResume } from '../../data/resumeData'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { saveAs } from 'file-saver'

export default function Resume() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('resumeData')
      return saved ? JSON.parse(saved) : defaultResume
    } catch { return defaultResume }
  })
  const [edit, setEdit] = useState(false)
  const resumeRef = useRef(null)

  const save = () => {
    localStorage.setItem('resumeData', JSON.stringify(data))
    setEdit(false)
  }

  const update = (section, key, value) => {
    setData(prev => ({ ...prev, [section]: key !== undefined ? { ...prev[section], [key]: value } : value }))
  }

  const updateArray = (section, index, key, value) => {
    setData(prev => {
      const arr = [...prev[section]]
      arr[index] = { ...arr[index], [key]: value }
      return { ...prev, [section]: arr }
    })
  }

  const addArrayItem = (section, template) => {
    setData(prev => ({ ...prev, [section]: [...prev[section], template] }))
  }

  const removeArrayItem = (section, index) => {
    setData(prev => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }))
  }

  const downloadPDF = async () => {
    const el = resumeRef.current
    if (!el) return
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfW = pdf.internal.pageSize.getWidth()
    const pdfH = (canvas.height * pdfW) / canvas.width
    let heightLeft = pdfH
    let position = 0
    pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfH)
    heightLeft -= pdf.internal.pageSize.getHeight()
    while (heightLeft > 0) {
      position = heightLeft - pdfH
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfH)
      heightLeft -= pdf.internal.pageSize.getHeight()
    }
    pdf.save('Tushar_Mohite_Resume.pdf')
  }

  const downloadDOCX = () => {
    const html = buildHTML()
    const blob = new Blob([html], { type: 'application/msword' })
    saveAs(blob, 'Tushar_Mohite_Resume.doc')
  }

  const downloadTXT = () => {
    const txt = buildTXT()
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
    saveAs(blob, 'Tushar_Mohite_Resume.txt')
  }

  const buildHTML = () => `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>${data.name} - Resume</title>
<style>
body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 800px; margin: auto; padding: 40px; color: #1e293b; }
h1 { font-size: 28px; margin: 0; } h2 { font-size: 18px; border-bottom: 2px solid #06b6d4; padding-bottom: 4px; margin-top: 24px; }
.contact { display: flex; gap: 16px; flex-wrap: wrap; font-size: 13px; color: #64748b; margin: 8px 0 16px; }
.skills { display: flex; flex-wrap: wrap; gap: 8px; }
.skills span { background: #f1f5f9; padding: 4px 12px; border-radius: 12px; font-size: 13px; }
.item { margin-bottom: 12px; }
.item-title { font-weight: 600; } .item-sub { font-size: 13px; color: #64748b; }
.summary { font-size: 14px; line-height: 1.6; color: #475569; }
</style></head><body>
<h1>${data.name}</h1>
<div class="contact"><span>${data.email}</span><span>${data.phone}</span><span>${data.location}</span><span>${data.linkedin}</span><span>${data.github}</span></div>
<p class="summary">${data.summary}</p>
<h2>Skills</h2><div class="skills">${data.skills.map(s => `<span>${s}</span>`).join('')}</div>
<h2>Projects</h2>${data.projects.map(p => `<div class="item"><div class="item-title">${p.name}</div><div class="item-sub">${p.tech}</div><div style="font-size:13px;color:#475569">${p.desc}</div></div>`).join('')}
<h2>Education</h2>${data.education.map(e => `<div class="item"><div class="item-title">${e.degree}</div><div class="item-sub">${e.school} · ${e.year}</div></div>`).join('')}
<h2>Certifications</h2><div class="skills">${data.certs.map(c => `<span>${c}</span>`).join('')}</div>
</body></html>`

  const buildTXT = () => {
    const lines = [
      data.name.toUpperCase(),
      '='.repeat(data.name.length + 2),
      `${data.email} | ${data.phone} | ${data.location}`,
      `${data.linkedin} | ${data.github}`,
      '',
      'SUMMARY',
      '-'.repeat(7),
      data.summary,
      '',
      'SKILLS',
      '-'.repeat(6),
      ...data.skills.map(s => `• ${s}`),
      '',
      'PROJECTS',
      '-'.repeat(8),
      ...data.projects.flatMap(p => [`${p.name} (${p.tech})`, `  ${p.desc}`, '']),
      'EDUCATION',
      '-'.repeat(9),
      ...data.education.map(e => `${e.degree} — ${e.school} (${e.year})`),
      '',
      'CERTIFICATIONS',
      '-'.repeat(14),
      ...data.certs.map(c => `• ${c}`),
    ]
    return lines.join('\n')
  }

  const Input = ({ label, value, onChange, multiline }) => (
    <div className="mb-3">
      <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
      {multiline ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={3}
          className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none resize-none" />
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none" />
      )}
    </div>
  )

  return (
    <section id="resume" className="section-padding">
      <div className="container-width">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mb-6" />

          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setEdit(!edit)}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer">
              {edit ? <FiEye size={16} /> : <FiEdit2 size={16} />}
              {edit ? 'Preview' : 'Edit'}
            </button>
            <button onClick={downloadPDF}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer">
              <FiFileText size={16} /> Download PDF
            </button>
            <button onClick={downloadDOCX}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer">
              <FiImage size={16} /> Download DOCX
            </button>
            <button onClick={downloadTXT}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer">
              <FiCode size={16} /> Download TXT
            </button>
          </div>
        </div>

        {edit ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold mb-6">Edit Resume</h3>

            <div className="grid sm:grid-cols-2 gap-x-6">
              <Input label="Full Name" value={data.name} onChange={v => update('name', null, v)} />
              <Input label="Title" value={data.title} onChange={v => update('title', null, v)} />
              <Input label="Email" value={data.email} onChange={v => update('email', null, v)} />
              <Input label="Phone" value={data.phone} onChange={v => update('phone', null, v)} />
              <Input label="Location" value={data.location} onChange={v => update('location', null, v)} />
              <Input label="LinkedIn URL" value={data.linkedin} onChange={v => update('linkedin', null, v)} />
              <Input label="GitHub URL" value={data.github} onChange={v => update('github', null, v)} />
              <Input label="Website" value={data.website} onChange={v => update('website', null, v)} />
            </div>
            <Input label="Professional Summary" value={data.summary} onChange={v => update('summary', null, v)} multiline />

            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm">Skills</h4>
                <button onClick={() => setData(prev => ({ ...prev, skills: [...prev.skills, ''] }))}
                  className="text-xs text-cyan-500 hover:text-cyan-400 cursor-pointer">+ Add Skill</button>
              </div>
              <div className="space-y-2">
                {data.skills.map((s, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={s} onChange={e => updateArray('skills', i, null, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none" />
                    <button onClick={() => removeArrayItem('skills', i)}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-sm cursor-pointer">✕</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm">Projects</h4>
                <button onClick={() => addArrayItem('projects', { name: '', tech: '', desc: '' })}
                  className="text-xs text-cyan-500 hover:text-cyan-400 cursor-pointer">+ Add Project</button>
              </div>
              <div className="space-y-4">
                {data.projects.map((p, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500">Project {i + 1}</span>
                      <button onClick={() => removeArrayItem('projects', i)}
                        className="text-xs text-red-500 cursor-pointer">Remove</button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <Input label="Name" value={p.name} onChange={v => updateArray('projects', i, 'name', v)} />
                      <Input label="Tech" value={p.tech} onChange={v => updateArray('projects', i, 'tech', v)} />
                      <Input label="Description" value={p.desc} onChange={v => updateArray('projects', i, 'desc', v)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm">Education</h4>
                <button onClick={() => addArrayItem('education', { degree: '', school: '', year: '' })}
                  className="text-xs text-cyan-500 hover:text-cyan-400 cursor-pointer">+ Add Education</button>
              </div>
              <div className="space-y-4">
                {data.education.map((e, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500">Education {i + 1}</span>
                      <button onClick={() => removeArrayItem('education', i)}
                        className="text-xs text-red-500 cursor-pointer">Remove</button>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <Input label="Degree" value={e.degree} onChange={v => updateArray('education', i, 'degree', v)} />
                      <Input label="School" value={e.school} onChange={v => updateArray('education', i, 'school', v)} />
                      <Input label="Year" value={e.year} onChange={v => updateArray('education', i, 'year', v)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm">Certifications</h4>
                <button onClick={() => setData(prev => ({ ...prev, certs: [...prev.certs, ''] }))}
                  className="text-xs text-cyan-500 hover:text-cyan-400 cursor-pointer">+ Add Certification</button>
              </div>
              <div className="space-y-2">
                {data.certs.map((c, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={c} onChange={e => updateArray('certs', i, null, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none" />
                    <button onClick={() => removeArrayItem('certs', i)}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-sm cursor-pointer">✕</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={save}
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer">
                Save Changes
              </button>
              <button onClick={() => { setEdit(false); setData(JSON.parse(localStorage.getItem('resumeData') || JSON.stringify(defaultResume))) }}
                className="px-6 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                Cancel
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div ref={resumeRef} className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-200 max-w-3xl mx-auto text-slate-800" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", lineHeight: 1.6 }}>
              <div className="text-center mb-6">
                <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: '-0.5px' }}>{data.name}</h1>
                <p style={{ color: '#06b6d4', fontWeight: 600, fontSize: 15, margin: '4px 0 8px' }}>{data.title}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', fontSize: 12, color: '#64748b' }}>
                  <span>{data.email}</span>
                  <span>{data.phone}</span>
                  <span>{data.location}</span>
                  <span>{data.linkedin.replace('https://', '')}</span>
                </div>
              </div>

              <Section title="Professional Summary">
                <p style={{ fontSize: 13, color: '#475569', margin: 0, lineHeight: 1.7 }}>{data.summary}</p>
              </Section>

              <Section title="Skills">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {data.skills.map((s, i) => (
                    <span key={i} style={{ background: '#f1f5f9', padding: '4px 14px', borderRadius: 20, fontSize: 12, color: '#334155', border: '1px solid #e2e8f0' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </Section>

              <Section title="Projects">
                {data.projects.map((p, i) => (
                  <div key={i} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{p.name}</span>
                      <span style={{ fontSize: 12, color: '#06b6d4' }}>{p.tech}</span>
                    </div>
                    <p style={{ fontSize: 13, color: '#475569', margin: '4px 0 0', lineHeight: 1.5 }}>{p.desc}</p>
                  </div>
                ))}
              </Section>

              <Section title="Education">
                {data.education.map((e, i) => (
                  <div key={i} style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{e.degree}</span>
                      <span style={{ fontSize: 13, color: '#64748b', marginLeft: 8 }}>{e.school}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>{e.year}</span>
                  </div>
                ))}
              </Section>

              <Section title="Certifications">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {data.certs.map((c, i) => (
                    <span key={i} style={{ background: '#f0f9ff', padding: '4px 14px', borderRadius: 20, fontSize: 12, color: '#0369a1', border: '1px solid #bae6fd' }}>
                      {c}
                    </span>
                  ))}
                </div>
              </Section>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

function Section({ title, children }) {
  return (
    <div style={{ marginTop: 24 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, borderBottom: '2px solid #06b6d4', paddingBottom: 4, margin: '0 0 12px', color: '#0f172a' }}>
        {title}
      </h2>
      {children}
    </div>
  )
}
