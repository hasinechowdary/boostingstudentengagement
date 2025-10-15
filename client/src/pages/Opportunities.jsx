import React, {useEffect, useState} from 'react'

export default function Opportunities(){
  const [opps, setOpps] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({studentEmail:'', hours:0, opportunityId:''})

  useEffect(()=>{
    fetch('/api/opportunities').then(r=>r.json()).then(data=>{setOpps(data); setLoading(false)}).catch(()=>setLoading(false))
  },[])

  const signUp = async (e) => {
    e.preventDefault();
    // Create student if doesn't exist (simple flow)
    let studentId = null;
    try{
      const res = await fetch('/api/students', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name: form.studentEmail.split('@')[0], email: form.studentEmail })
      });
      const student = await res.json();
      studentId = student._id;
    }catch(err){
      // if exists, try fetch list and find
      const list = await (await fetch('/api/students')).json();
      const found = list.find(s=>s.email===form.studentEmail);
      if(found) studentId = found._id;
    }

    if(!studentId){
      alert('Failed to resolve student');
      return;
    }

    const payload = { studentId, opportunityId: form.opportunityId, hours: Number(form.hours) }
    const r = await fetch('/api/participation/signup', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    if(r.ok) {
      alert('Signed up!');
      setForm({studentEmail:'', hours:0, opportunityId:''});
    } else {
      const err = await r.json();
      alert('Error: '+(err.error || 'unknown'));
    }
  }

  return (
    <div>
      <h2>Opportunities</h2>
      {loading ? <p>Loading...</p> :
        <div className="grid">
          {opps.map(o=>(
            <div className="card" key={o._id}>
              <h3>{o.title}</h3>
              <p className="small">{o.description}</p>
              <p className="small"><strong>Location:</strong> {o.location || 'TBD'} • <strong>Hours:</strong> {o.hours || 0}</p>
            </div>
          ))}
        </div>
      }

      <div style={{marginTop:20}} className="card">
        <h3>Sign up for an opportunity</h3>
        <form onSubmit={signUp}>
          <div className="form-row">
            <label className="label">Your email</label>
            <input className="input" value={form.studentEmail} onChange={e=>setForm({...form, studentEmail:e.target.value})} required />
          </div>
          <div className="form-row">
            <label className="label">Opportunity</label>
            <select className="input" value={form.opportunityId} onChange={e=>setForm({...form, opportunityId:e.target.value})} required>
              <option value="">Select one</option>
              {opps.map(o=> <option key={o._id} value={o._id}>{o.title}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="label">Planned hours</label>
            <input type="number" min="0" className="input" value={form.hours} onChange={e=>setForm({...form, hours:e.target.value})} />
          </div>
          <button className="btn" type="submit">Sign up</button>
        </form>
      </div>
    </div>
  )
}
