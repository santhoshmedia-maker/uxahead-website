import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | UX Ahead</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="min-h-screen bg-dark text-white flex flex-col items-center justify-center px-5">
        <img src="/logo-mark.svg" alt="" className="w-16 h-20 mb-10 opacity-40" />
        <h1 className="font-display text-6xl md:text-8xl mb-4">404</h1>
        <p className="font-body text-xl text-slate mb-10">This page does not exist.</p>
        <Link
          to="/"
          className="font-body font-bold text-accent border-b-2 border-accent pb-1 text-lg hover:text-white transition-colors"
        >
          Back to homepage →
        </Link>
      </section>
    </>
  )
}
