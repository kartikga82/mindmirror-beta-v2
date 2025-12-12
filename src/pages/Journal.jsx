import React, {useState,useEffect} from 'react'
const STORAGE_KEY = 'mm_journals'

export default function Journal(){
  const [text,setText] = useState('')
  const [entries,setEntries] = useState([])

  useEffect(()=>{
    const v = localStorage.getItem(STORAGE_KEY)
    if(v) setEntries(JSON.parse(v))
  },[])

  function save(){
    if(!text.trim()) return
    const item = { id: Date.now(), content: text, createdAt: new Date().toISOString() }
    const arr = [item, ...entries]
    setEntries(arr)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
    setText('')
  }

  return (
    <div>
      <h2>Journal</h2>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={6} className="textarea" placeholder="Write your reflection..." />
      <div style={{marginTop: 8}}>
        <button onClick={save} className="btn">Save Entry</button>
      </div>
      <div className="list">
        {entries.map(e=>(
          <div key={e.id} className="entry">
            <div className="meta">{new Date(e.createdAt).toLocaleString()}</div>
            <div>{e.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
