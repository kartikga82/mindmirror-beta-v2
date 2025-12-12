import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="header">
      <h1>MindMirror Beta</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/journal">Journal</Link>
        <Link to="/mood">Mood</Link>
        <Link to="/analyzer">Analyze</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/help-me">Help Me</Link>
      </nav>
    </header>
  )
}
