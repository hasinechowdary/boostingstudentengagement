import React, {useEffect, useState} from 'react'

export default function Dashboard(){
  const [students, setStudents] = useState([])
  const [participations, setParticipations] = useState([])
  useEffect(()=>{
    fetch('/api/students').then(r=>r.json()).then(setStudents).catch(()=>{})
    fetch('/api/participation').then(r=>r.json()).then(setParticipations).catch(()=>{})
  },[])

  return (
    <div>
      <h2>Student Dashboard</h2>
      <p className="small">Shows students and their total hours (from participation marked as attended).</p>

      <div className="grid" style={{marginTop:12}}>
        {students.map(s=>(
          <div className="card" key={s._id}>
            <h3>{s.name}</h3>
            <p className="small"><strong>Email:</strong> {s.email}</p>
            <p className="small"><strong>Total Hours:</strong> {s.totalHours || 0}</p>
          </div>
        ))}
      </div>

      <div style={{marginTop:20}}>
        <h3>Recent participation</h3>
        {participations.map(p=>(
          <div key={p._id} className="card">
            <p><strong>{p.student?.name || p.student}</strong> — {p.opportunity?.title || p.opportunity} • {p.hours} hours • {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
