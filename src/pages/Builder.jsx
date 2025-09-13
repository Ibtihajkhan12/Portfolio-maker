import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { savePortfolio } from '../utils/storage'
import { v4 as uuidv4 } from 'uuid'

export default function Builder(){
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name:'', tagline:'', about:'', skills:'', projects:'',
    github:'', linkedin:'', twitter:'', website:'',
    experience: [{company:'', role:'', duration:''}], education:'', template:'classic', avatar:''
  })

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  function handleAvatar(e){
    const file = e.target.files[0]
    if(!file) return
    const reader = new FileReader()
    reader.onload = ()=> setForm(f=>({...f, avatar: reader.result}))
    reader.readAsDataURL(file)
  }

  function addExperience(){
    setForm(f=>({...f, experience:[...f.experience, {company:'', role:'', duration:''}]}))
  }
  function updateExperience(idx, key, value){
    const exp = form.experience.map((ex,i)=>(i===idx?{...ex,[key]:value}:ex))
    setForm(f=>({...f, experience: exp}))
  }
  function removeExperience(idx){
    setForm(f=>({...f, experience: f.experience.filter((_,i)=>i!==idx)}))
  }

  function handleSubmit(e){
    e.preventDefault()
    const id = uuidv4().split('-')[0]
    const data = {...form, id, skills: form.skills.split(',').map(s=>s.trim()).filter(Boolean), projects: form.projects.split(',').map(s=>s.trim()).filter(Boolean)}
    savePortfolio(id, data)
    navigate(`/portfolio/${id}`)
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4">Create your Portfolio</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm muted">Full name</label>
            <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm muted">Tagline / Role</label>
            <input className="input" name="tagline" value={form.tagline} onChange={handleChange} placeholder="Full-stack developer" />
          </div>
        </div>

        <div>
          <label className="block text-sm muted">About</label>
          <textarea className="input" name="about" value={form.about} onChange={handleChange} rows="4" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm muted">Skills (comma separated)</label>
            <input className="input" name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node, Tailwind" />
          </div>
          <div>
            <label className="block text-sm muted">Projects (comma separated)</label>
            <input className="input" name="projects" value={form.projects} onChange={handleChange} placeholder="Project A, Project B" />
          </div>
        </div>

        <div>
          <label className="block text-sm muted">Avatar / Profile Photo</label>
          <input type="file" accept="image/*" onChange={handleAvatar} className="text-sm mt-1" />
          {form.avatar && <img src={form.avatar} alt="avatar" className="profile-img mt-3" />}
        </div>

        <div>
          <label className="block text-sm muted">Experience</label>
          <div className="space-y-2 mt-2">
            {form.experience.map((ex, i) => (
              <div key={i} className="p-3 border border-slate-700 rounded-md">
                <input className="input mb-2" placeholder="Company" value={ex.company} onChange={e=>updateExperience(i,'company', e.target.value)} />
                <input className="input mb-2" placeholder="Role / Job Title" value={ex.role} onChange={e=>updateExperience(i,'role', e.target.value)} />
                <input className="input mb-2" placeholder="Duration (e.g. 2021 - 2023)" value={ex.duration} onChange={e=>updateExperience(i,'duration', e.target.value)} />
                <div className="flex gap-2">
                  <button type="button" className="btn" onClick={()=>removeExperience(i)}>Remove</button>
                </div>
              </div>
            ))}
            <button type="button" className="btn" onClick={addExperience}>Add Experience</button>
          </div>
        </div>

        <div>
          <label className="block text-sm muted">Education</label>
          <input className="input" name="education" value={form.education} onChange={handleChange} placeholder="Degree / Institute" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm muted">GitHub</label>
            <input className="input" name="github" value={form.github} onChange={handleChange} placeholder="https://github.com/username" />
          </div>
          <div>
            <label className="block text-sm muted">LinkedIn</label>
            <input className="input" name="linkedin" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm muted">Twitter</label>
            <input className="input" name="twitter" value={form.twitter} onChange={handleChange} placeholder="https://twitter.com/username" />
          </div>
          <div>
            <label className="block text-sm muted">Website</label>
            <input className="input" name="website" value={form.website} onChange={handleChange} placeholder="https://your.site" />
          </div>
        </div>

        <div>
          <label className="block text-sm muted">Template</label>
          <div className="flex gap-3 mt-2">
            <label className="p-3 border rounded cursor-pointer">
              <input type="radio" name="template" value="classic" checked={form.template==='classic'} onChange={e=>setForm(f=>({...f, template:'classic'}))} /> Classic
            </label>
            <label className="p-3 border rounded cursor-pointer">
              <input type="radio" name="template" value="modern" checked={form.template==='modern'} onChange={e=>setForm(f=>({...f, template:'modern'}))} /> Modern
            </label>
          </div>
        </div>

        <div className="pt-4">
          <button className="btn" type="submit">Generate public portfolio</button>
        </div>
      </form>
    </div>
  )
}
