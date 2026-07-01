import Logo from "../assets/images/logo.png"
import { ArrowRight, AtSign, MessageCircle, Send, Globe, Mail, Phone, MapPin } from "lucide-react"

const columns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
  },
  {
    title: "Resources",
    links: ["Help center", "Guides", "Blog", "API docs", "Community"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Customers", "Privacy", "Terms"],
  },
]

const socials = [
  { icon: AtSign, label: "X / Twitter" },
  { icon: MessageCircle, label: "LinkedIn" },
  { icon: Send, label: "Telegram" },
  { icon: Globe, label: "Website" },
]

export default function Footer() {
  return (
    <footer className="bg-(--color-primary-dark) text-white">
      {/* CTA band */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-px overflow-hidden rounded-3xl bg-brand px-6 py-12 shadow-2xl sm:px-12 lg:py-16">
          <div className="pointer-events-none absolute  bg-(gradient) -right-10 -top-10 h-48 w-48 rounded-full  blur-2xl" />
          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to grow smarter?
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-white/80">
                Join thousands of small businesses moving from paper to digital with TallyLog.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button>
                Get Started
                <ArrowRight className="ml-1 h-4 w-4" />
              </button>
              <button>
                View Demo</button>
      
            </div>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="[&_span]:text-white [&_.text-brand]:text-gold">
              <img src={Logo} alt="" />
              TallyLog
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Smart inventory and business management for small businesses. Track stock,
              monitor sales, and grow with confidence.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" /> hello@tallylog.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" /> +1 (555) 012-3456
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" /> 100 Market St, San Francisco
              </li>
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/70 transition-colors hover:text-gold">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/60">© {new Date().getFullYear()} TallyLog. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors hover:bg-gold hover:text-navy"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
