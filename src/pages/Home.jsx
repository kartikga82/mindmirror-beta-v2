import React from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../assets/mindmirror-hero.png'
import chatImg from '../assets/chat-ui.png'

export default function Home(){
  return (
    <div>
      <section className="hero">
        <div className="heroText">
          <h2>MindMirror Beta</h2>
          <p>
            A culturally aware mental wellbeing companion: reflection, mood tracking,
            insights, and gentle support — all in one place.
          </p>
          <div className="heroBtns">
            <Link to="/journal" className="btn">Start Journaling</Link>
            <Link to="/help-me" className="btn secondary">Help Me</Link>
          </div>
        </div>
        <div>
          <img src={heroImg} alt="Mind Mirror hero" className="heroImg" />
        </div>
      </section>

      <section className="grid" style={{marginTop: 16}}>
        <div className="card">
          <h2>Daily Reflection</h2>
          <p>Write about your thoughts, experiences, and emotions.</p>
          <Link to="/journal" className="btn">Journal</Link>
        </div>
        <div className="card">
          <h2>Mood Tracker</h2>
          <p>Log your mood using sliders and track trends.</p>
          <Link to="/mood" className="btn">Mood</Link>
        </div>
        <div className="card">
          <h2>Thought Analyzer</h2>
          <p>Identify recurring themes from your journal.</p>
          <Link to="/analyzer" className="btn">Analyze</Link>
        </div>
        <div className="card">
          <h2>Insights</h2>
          <p>Review recent mood scores and patterns.</p>
          <Link to="/insights" className="btn">Insights</Link>
        </div>
      </section>

      <section className="card" style={{marginTop: 16}}>
        <h2>Always-on support (demo)</h2>
        <p>Try the “Help Me” chat for quick grounding, breathing, and journaling prompts.</p>
        <img src={chatImg} alt="Chat UI example" className="inlineImg" />
      </section>
    </div>
  )
}
