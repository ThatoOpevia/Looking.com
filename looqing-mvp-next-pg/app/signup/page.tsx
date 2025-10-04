'use client'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  companyName: z.string().min(2),
  contactName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  category: z.string().min(2),
  city: z.string().min(2),
  suburb: z.string().optional(),
  description: z.string().max(500).optional(),
})

export default function Signup(){
  const { register, handleSubmit, formState:{errors, isSubmitSuccessful}, reset } = useForm({ resolver: zodResolver(schema) })
  const onSubmit = async (data:any)=>{
    const res = await fetch('/api/leads', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) })
    if(res.ok){ reset() }
  }
  return (
    <section className="section">
      <div className="container max-w-3xl">
        <h1 className="text-2xl font-bold mb-2">List your business</h1>
        <p className="text-slate-600 mb-6">Join LOOQING and we&apos;ll notify you when bookings go live.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="card grid sm:grid-cols-2 gap-4">
          <div><label className="label">Company Name*</label><input className="input" {...register('companyName')} /></div>
          <div><label className="label">Contact Person*</label><input className="input" {...register('contactName')} /></div>
          <div><label className="label">Email*</label><input className="input" type="email" {...register('email')} /></div>
          <div><label className="label">Phone*</label><input className="input" {...register('phone')} /></div>
          <div><label className="label">Primary Category*</label><input className="input" placeholder="e.g. Barber, Mechanic" {...register('category')} /></div>
          <div><label className="label">City*</label><input className="input" {...register('city')} /></div>
          <div className="sm:col-span-2"><label className="label">Suburb</label><input className="input" {...register('suburb')} /></div>
          <div className="sm:col-span-2"><label className="label">Short description (≤ 500)</label><textarea className="input" rows={4} {...register('description')}/></div>
          <button className="btn sm:col-span-2">Submit</button>
        </form>
        {Object.keys(errors).length > 0 && <p className="text-red-600 mt-3">Please fix the highlighted fields.</p>}
        {isSubmitSuccessful && <p className="text-green-700 mt-3">✅ Thanks! We&apos;ll be in touch soon.</p>}
      </div>
    </section>
  )
}
