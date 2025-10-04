export default function Footer(){
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="container py-10 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:gap-6 items-center md:items-start justify-between">
        <p>© {new Date().getFullYear()} LOOQING. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
