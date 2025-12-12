import React from 'react'

export default function Pricing(){
  return (
    <div>
      <h2>Pricing</h2>

      <div className="card">
        <h3>Freemium</h3>
        <p>Basic monitoring is free.</p>
      </div>

      <div className="card">
        <h3>Premium Subscription (CAD $15–$30 / month)</h3>
        <ul>
          <li>Advanced features</li>
          <li>Priority therapy sessions</li>
        </ul>
      </div>

      <div className="card">
        <h3>Pay‑Per‑Session</h3>
        <p>Commission for live therapist sessions booked through the platform.</p>
      </div>

      <div className="card">
        <h3>Corporate Wellness Plans</h3>
        <p>Enterprise subscriptions with anonymized analytics.</p>
      </div>

      <div className="card">
        <h3>Partnerships</h3>
        <p>Tie-ups with insurance providers to include therapy coverage.</p>
      </div>

      <div className="card">
        <h3>Optional Modules (CAD $10–$25 / month)</h3>
        <ul>
          <li>Cognitive screening</li>
          <li>Chronic illness support add-ons</li>
        </ul>
      </div>
    </div>
  )
}
