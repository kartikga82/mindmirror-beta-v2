import React, {useEffect,useState} from 'react'

export default function Analyzer(){
  const [result,setResult]=useState([])

  useEffect(()=>{
    const v = localStorage.getItem('mm_journals')
    if(!v) return
    const text = JSON.parse(v).map(x=>x.content).join(' ')
    const words = text.toLowerCase().replace(/[^a-z\s]/g,'').split(/\s+/).filter(Boolean)
    const counts = {}
    words.forEach(w => counts[w] = (counts[w]||0) + 1)
    const arr = Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,20)
    setResult(arr)
  },[])

  return (
    <div>
      <h2>Thought Pattern Analyzer</h2>
      <p>Top recurring words from your journal (demo).</p>
      <ul>
        {result.map(([w,c]) => <li key={w}>{w} — {c}</li>)}
      </ul>
      {!result.length && <p className="note">Add a few journal entries first, then come back here.</p>}
    </div>
  )
}
