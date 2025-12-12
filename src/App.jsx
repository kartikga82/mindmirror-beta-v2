import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Journal from './pages/Journal'
import Mood from './pages/Mood'
import Analyzer from './pages/Analyzer'
import Insights from './pages/Insights'
import Pricing from './pages/Pricing'
import HelpMe from './pages/HelpMe'

export default function App(){
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/journal" element={<Journal/>} />
          <Route path="/mood" element={<Mood/>} />
          <Route path="/analyzer" element={<Analyzer/>} />
          <Route path="/insights" element={<Insights/>} />
          <Route path="/pricing" element={<Pricing/>} />
          <Route path="/help-me" element={<HelpMe/>} />
        </Routes>
      </main>
      <footer className="footer">MindMirror Beta — demo</footer>
    </div>
  )
}
