import React, {useEffect,useState} from 'react'

export default function Insights(){
  const [data,setData]=useState([])

  useEffect(()=>{
    const v = localStorage.getItem('mm_moods')
    if(!v) return
    const arr = JSON.parse(v).slice().reverse()
    setData(arr)
  },[])

  return (
    <div>
      <h2>Insights</h2>
      <p>Recent mood scores (demo).</p>
      <ul>
        {data.map(d => (
          <li key={d.id}>{new Date(d.createdAt).toLocaleDateString()} — {d.score}</li>
        ))}
      </ul>
      {!data.length && <p className="note">Log a few moods first, then come back here.</p>}
    </div>
  )
}
