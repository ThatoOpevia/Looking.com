import Link from 'next/link'
import Image from 'next/image'
import { CATEGORIES } from '@/lib/categories'

export default function HomePage(){
  return (
    <div>
      <section className="section bg-gradient-to-b from-white to-slate-100">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900">
              Find & book trusted services — anywhere.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              From barbers and mechanics to tutors and cleaners. Compare profiles, chat, and pay securely.
            </p>
            <div className="mt-6 flex gap-3">
              <Link className="btn" href="/search">Find Services</Link>
              <Link className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 font-semibold" href="/signup">List Your Business</Link>
            </div>
          </div>
          <div className="relative">
            <Image src="https://images.unsplash.com/photo-1521038740976-1b445a1029dc?auto=format&fit=crop&w=900&q=60" alt="People collaborating" width={900} height={650} className="rounded-xl shadow-sm"/>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">Top categories</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.slug} href={`/c/${cat.slug}`} className="card hover:shadow-md transition">
                <div className="text-lg font-semibold">{cat.label}</div>
                <div className="text-sm text-slate-500 mt-2">Explore providers</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid md:grid-cols-3 gap-6">
          {[
            {title:'Search', desc:'Filter by location, category, price & availability.'},
            {title:'Connect & schedule', desc:'Chat, share images and agree on the details.'},
            {title:'Pay securely', desc:'Deposit, full payment or escrow with fast payout.'}
          ].map((s,i)=>(
            <div key={i} className="card">
              <h3 className="font-bold text-lg">{s.title}</h3>
              <p className="text-slate-600 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
