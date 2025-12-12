import React, { useMemo, useState } from 'react'

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)) }

export default function HelpMe(){
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Hi — I’m MindMirror assistant. Want to check in together? (yes/no)" }
  ])
  const [input, setInput] = useState('')
  const [step, setStep] = useState('consent') // consent -> mood -> choice -> done

  const canned = useMemo(()=>({
    breathing: "Breathing: inhale 4s, hold 2s, exhale 6s. Repeat 5 times. Notice your shoulders drop.",
    grounding: "Grounding (5-4-3-2-1): 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.",
    prompt: "Journaling prompt: What happened today? What did you feel? What do you need right now? One small next step?"
  }), [])

  function botSay(text){
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), from:'bot', text }])
  }

  function send(){
    const q = input.trim()
    if(!q) return
    const lower = q.toLowerCase()

    setMessages(prev => [...prev, { id: Date.now(), from:'user', text:q }])
    setInput('')

    if(step === 'consent'){
      if(lower.startsWith('y')){
        botSay("Thanks. On a scale of 1–10, how are you feeling right now?")
        setStep('mood')
      } else {
        botSay("No problem. If you change your mind, type “yes”.")
      }
      return
    }

    if(step === 'mood'){
      const num = Number(q.replace(/[^0-9.]/g,''))
      if(Number.isFinite(num)){
        const score = clamp(Math.round(num), 0, 10)
        botSay(`Got it — ${score}/10. Would you like: (1) breathing (2) grounding (3) journaling prompt?`)
        setStep('choice')
      } else {
        botSay("Please reply with a number from 0 to 10.")
      }
      return
    }

    if(step === 'choice'){
      if(lower.includes('1') || lower.includes('breath')) botSay(canned.breathing)
      else if(lower.includes('2') || lower.includes('ground')) botSay(canned.grounding)
      else if(lower.includes('3') || lower.includes('journal') || lower.includes('prompt')) botSay(canned.prompt)
      else {
        botSay("Reply with 1, 2, or 3 (breathing / grounding / journaling prompt).")
        return
      }
      botSay("If you’d like, you can also write a short sentence about what’s on your mind.")
      setStep('done')
      return
    }

    // done
    if(lower.includes('breath')) botSay(canned.breathing)
    else if(lower.includes('ground')) botSay(canned.grounding)
    else if(lower.includes('prompt') || lower.includes('journal')) botSay(canned.prompt)
    else if(lower.includes('stress')) botSay("Stress can be heavy. Try breathing or grounding again, and consider a short walk if possible.")
    else if(lower.includes('anxiety')) botSay("Anxiety can spike fast. Try grounding and name the feeling without judging it.")
    else if(lower.includes('sleep')) botSay("For sleep: reduce screens 1 hour before bed and try a calm breathing cycle.")
    else botSay("Thanks for sharing. Want another exercise? Type: breathing / grounding / prompt.")
  }

  return (
    <div>
      <h2>Help Me</h2>
      <p className="note">Demo only (not therapy). If you’re in immediate danger, call local emergency services.</p>

      <div className="chatbox">
        {messages.map(m => (
          <div key={m.id} className={m.from==='user' ? 'bubble user' : 'bubble bot'}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="compose">
        <input
          value={input}
          onChange={e=>setInput(e.target.value)}
          placeholder="Type here…"
          onKeyDown={(e)=>{ if(e.key==='Enter') send() }}
        />
        <button onClick={send} className="btn">Send</button>
      </div>
    </div>
  )
}
