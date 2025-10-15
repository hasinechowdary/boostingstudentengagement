import React, {useState, useEffect} from 'react'

export default function Admin(){
  const [opps, setOpps] = useState([])
  const [form, setForm] = useState({title:'', description:'', location:'', hours:1, capacity:10})

  useEffect(()=>{
    fetch('/api/opportunities').then(r=>r.json()).then(setOpps).catch(()=>{})
  },[])

  const create = async (e) => {
    e.preventDefault();
    const r = await fetch('/api/opportunities', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    });
    if(r.ok){ setForm({title:'', description:'', location:'', hours:1, capacity:10}); setOpps(await (await fetch('/api/opportunities')).json()) }
    else{ const err = await r.json(); alert('Error: '+(err.error||'unknown')) }
  }

  return (
    <div>
      <h2>Admin</h2>
      <div className="card">
        <h3>Create Opportunity</h3>
        <form onSubmit={create}>
          <div className="form-row">
            <label className="label">Title</label>
            <input className="input" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
          </div>
          <div className="form-row">
            <label className="label">Description</label>
            <textarea className="input" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          </div>
          <div className="form-row">
            <label className="label">Location</label>
            <input className="input" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
          </div>
          <div className="grid">
            <div>
              <label className="label">Hours</label>
              <input type="number" className="input" value={form.hours} onChange={e=>setForm({...form, hours:Number(e.target.value)})} />
            </div>
            <div>
              <label className="label">Capacity</label>
              <input type="number" className="input" value={form.capacity} onChange={e=>setForm({...form, capacity:Number(e.target.value)})} />
            </div>
          </div>
          <button className="btn" type="submit" style={{marginTop:10}}>Create</button>
        </form>
      </div>

      <div style={{marginTop:20}}>
        <h3>Existing Opportunities</h3>
        {opps.map(o=>(
          <div key={o._id} className="card">
            <h4>{o.title}</h4>
            <p className="small">{o.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
