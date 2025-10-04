'use client'
import { useState } from 'react'

export default function SearchPage(){
  const [city,setCity]=useState('')
  const [category,setCategory]=useState('')
  return (
    <section className="section">
      <div className="container">
        <h1 className="text-2xl font-bold mb-4">Search services</h1>
        <div className="grid md:grid-cols-3 gap-3 mb-6">
          <input className="input" placeholder="City or area" value={city} onChange={e=>setCity(e.target.value)}/>
          <input className="input" placeholder="Category (e.g. Barber, Mechanic)" value={category} onChange={e=>setCategory(e.target.value)}/>
          <button className="btn">Search</button>
        </div>
        <div className="text-slate-500">Results will appear here (hook to Algolia / API).</div>
      </div>
    </section>
  )
}
