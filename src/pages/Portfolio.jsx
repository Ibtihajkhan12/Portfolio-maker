import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { loadPortfolio } from '../utils/storage'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

function Classic({data}){
  return (
    <div className="card">
      <div className="flex items-center gap-4">
        {data.avatar && <img src={data.avatar} alt="avatar" className="profile-img" />}
        <div>
          <h1 className="text-3xl font-bold">{data.name}</h1>
          <div className="muted">{data.tagline}</div>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="text-lg font-semibold">About</h3>
        <p className="muted mt-2">{data.about}</p>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Skills</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {data.skills.map((s,i)=>(<span key={i} className="px-3 py-1 bg-slate-700 rounded-full text-sm">{s}</span>))}
        </div>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Experience</h3>
        <div className="mt-2 space-y-3">
          {data.experience.map((ex,i)=>(
            <div key={i} className="p-3 border rounded-md">
              <div className="font-semibold">{ex.role} — <span className="muted">{ex.company}</span></div>
              <div className="muted text-sm">{ex.duration}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Projects</h3>
        <ul className="list-disc list-inside mt-2">
          {data.projects.map((p,i)=>(<li key={i}>{p}</li>))}
        </ul>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Education</h3>
        <p className="muted mt-2">{data.education}</p>
      </section>

      <section className="mt-4">
        <h3 className="text-lg font-semibold">Socials</h3>
        <div className="mt-2 space-y-1">
          {data.github && <div><a href={data.github} target="_blank" rel="noreferrer" className="text-indigo-300">GitHub</a></div>}
          {data.linkedin && <div><a href={data.linkedin} target="_blank" rel="noreferrer" className="text-indigo-300">LinkedIn</a></div>}
          {data.twitter && <div><a href={data.twitter} target="_blank" rel="noreferrer" className="text-indigo-300">Twitter</a></div>}
          {data.website && <div><a href={data.website} target="_blank" rel="noreferrer" className="text-indigo-300">Website</a></div>}
        </div>
      </section>
    </div>
  )
}

function Modern({data}){
  return (
    <div className="rounded-2xl overflow-hidden" style={{background:'linear-gradient(135deg,#0ea5e9 0%, #7c3aed 100%)'}}>
      <div className="p-6 max-w-3xl mx-auto bg-white/10 rounded-lg">
        <div className="flex items-center gap-4">
          {data.avatar && <img src={data.avatar} alt="avatar" className="profile-img" />}
          <div>
            <h1 className="text-3xl font-bold text-white">{data.name}</h1>
            <div className="muted">{data.tagline}</div>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white">About</h3>
            <p className="muted mt-2">{data.about}</p>

            <h3 className="text-lg font-semibold text-white mt-4">Socials</h3>
            <div className="mt-2 space-y-1">
              {data.github && <div><a href={data.github} target="_blank" rel="noreferrer" className="text-white/90">GitHub</a></div>}
              {data.linkedin && <div><a href={data.linkedin} target="_blank" rel="noreferrer" className="text-white/90">LinkedIn</a></div>}
              {data.twitter && <div><a href={data.twitter} target="_blank" rel="noreferrer" className="text-white/90">Twitter</a></div>}
              {data.website && <div><a href={data.website} target="_blank" rel="noreferrer" className="text-white/90">Website</a></div>}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Skills</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {data.skills.map((s,i)=>(<span key={i} className="px-3 py-1 bg-white/20 rounded-full text-sm">{s}</span>))}
            </div>

            <h3 className="text-lg font-semibold text-white mt-4">Projects</h3>
            <div className="mt-2 space-y-2">
              {data.projects.map((p,i)=>(<div key={i} className="bg-white/10 p-3 rounded">{p}</div>))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio(){
  const { id } = useParams()
  const data = loadPortfolio(id)
  if(!data) return (
    <div className="card">
      <h3>Portfolio Not Found</h3>
      <p className="muted">Make sure you're using the same browser where it was created (localStorage).</p>
      <p className="mt-4"><Link to="/">Create one</Link></p>
    </div>
  )

  const handleDownload = async () => {
    const el = document.getElementById('portfolio')
    const canvas = await html2canvas(el)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p','mm','a4')
    const width = pdf.internal.pageSize.getWidth()
    const height = (canvas.height * width) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, width, height)
    pdf.save(`${data.name || 'portfolio'}.pdf`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="muted">ID: {data.id}</div>
        <div className="flex gap-2">
          <button className="btn" onClick={handleDownload}>Download PDF</button>
          <Link to="/" className="text-indigo-300">Build new</Link>
        </div>
      </div>

      <div id="portfolio">
        {data.template === 'modern' ? <Modern data={data} /> : <Classic data={data} />}
      </div>
    </div>
  )
}
