interface Props { params: { slug: string } }
export default function ProviderProfile({ params }: Props){
  return (
    <section className="section">
      <div className="container">
        <h1 className="text-2xl font-bold">Provider: {params.slug}</h1>
        <p className="text-slate-600 mt-2">Profile details, offerings, gallery and reviews will appear here.</p>
      </div>
    </section>
  )
}
