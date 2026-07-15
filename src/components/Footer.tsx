function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-emerald-900/30 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-zinc-500">
        <p>
          © {year}{" "}
          <span className="text-emerald-400 font-medium">Arpan Mandal</span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
