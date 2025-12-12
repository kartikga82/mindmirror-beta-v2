import React, {useState,useEffect} from 'react'
const KEY = 'mm_moods'

export default function Mood(){
  const [val,setVal]=useState(5)
  const [logs,setLogs]=useState([])

  useEffect(()=>{
    const v = localStorage.getItem(KEY)
    if(v) setLogs(JSON.parse(v))
  },[])

  function save(){
    const item = { id: Date.now(), score: val, createdAt: new Date().toISOString() }
    const arr = [item, ...logs]
    setLogs(arr)
    localStorage.setItem(KEY, JSON.stringify(arr))
  }

  return (
    <div>
      <h2>Mood Tracker</h2>
      <div className="card">
        <div>How are you feeling today?</div>
        <input type="range" min="0" max="10" value={val} onChange={e=>setVal(Number(e.target.value))} />
        <div style={{marginTop: 6}}>Score: <b>{val}</b></div>
        <div style={{marginTop: 8}}>
          <button onClick={save} className="btn">Save Mood</button>
        </div>
      </div>
      <div className="list">
        {logs.map(l=>(
          <div key={l.id} className="entry">{new Date(l.createdAt).toLocaleString()} — {l.score} / 10</div>
        ))}
      </div>
    </div>
  )
}
