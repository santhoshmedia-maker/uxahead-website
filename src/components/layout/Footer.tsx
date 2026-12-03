import { Link } from 'react-router-dom'


export default function Footer() {
  return (
    <footer aria-label="Site footer">
      {/* Bottom Section */}
      <section className="bg-dark py-16 md:py-20">
        <div className="max-w-content mx-auto px-5 md:px-[30px] lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Col 1: Logo + description */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2.5 mb-6">
                <img src="/logo-mark.svg" alt="UX Ahead" className="w-7 h-8" />
                <span className="font-display text-2xl text-white uppercase tracking-tight">
                  UX Ahead
                </span>
              </Link>
              <p className="font-body text-sm text-slate leading-relaxed max-w-xs">
                Senior-led product design and AI readiness for product companies.
              </p>
            </div>

            {/* Col 2: Explore */}
            <div>
              <h4 className="font-body text-xs font-bold uppercase tracking-widest text-white mb-6">
                Explore
              </h4>
              <ul className="space-y-3">
                <li><Link to="/how-we-work" className="font-body text-sm text-slate hover:text-white transition-colors">How We Work</Link></li>
                <li><Link to="/ai-readiness" className="font-body text-sm text-slate hover:text-white transition-colors">AI Readiness</Link></li>
                <li><Link to="/case-studies" className="font-body text-sm text-slate hover:text-white transition-colors">Case Studies</Link></li>
                <li><Link to="/startups" className="font-body text-sm text-slate hover:text-white transition-colors">For Startups</Link></li>
                <li><a href="https://linkedin.com/in/santhoshrb" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-slate hover:text-white transition-colors">LinkedIn</a></li>
              </ul>
            </div>

            {/* Col 3: Connect */}
            <div>
              <h4 className="font-body text-xs font-bold uppercase tracking-widest text-white mb-6">
                Connect
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:santhosh@uxahead.com" className="font-body text-sm text-cyan hover:text-white transition-colors">
                    santhosh@uxahead.com
                  </a>
                </li>
                <li>
                  <a href="tel:+447411696111" className="font-body text-sm text-cyan hover:text-white transition-colors">
                    +44 7411 696 111
                  </a>
                </li>
                <li>
                  <span className="font-body text-sm text-slate">Wokingham, United Kingdom</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8">
            <p className="font-body text-xs text-slate text-center">
              &copy; 2026 UX Ahead. Senior-led product design and AI readiness for product companies.
            </p>
          </div>
        </div>
      </section>
    </footer>
  )
}
