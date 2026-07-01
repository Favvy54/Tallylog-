import { Check } from "lucide-react"
// import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    description: "For solo owners getting started with digital records.",
    features: ["Up to 100 products", "Basic inventory tracking", "Sales logging", "1 user seat"],
    cta: "Start free",
    href: "/signup",
    featured: false,
  },
  {
    name: "Growth",
    price: "$29",
    period: "/mo",
    description: "For growing shops that need insights and alerts.",
    features: [
      "Unlimited products",
      "Expiry & low-stock alerts",
      "Performance reports",
      "Smart business insights",
      "Up to 5 user seats",
    ],
    cta: "Get Started",
    href: "/signup",
    featured: true,
  },
  {
    name: "Business",
    price: "$79",
    period: "/mo",
    description: "For multi-location businesses that need scale.",
    features: [
      "Everything in Growth",
      "Multi-location support",
      "Advanced analytics",
      "Priority support",
      "Unlimited seats",
    ],
    cta: "Contact sales",
    href: "/signup",
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-brand">Pricing</span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Start free and upgrade as you grow. No hidden fees.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl bg-card p-7 shadow-sm transition-shadow hover:shadow-lg ${
                plan.featured
                  ? "border-2 border-gold shadow-xl lg:-mt-4 lg:mb-4"
                  : "border border-border"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy shadow-sm">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-navy">{plan.price}</span>
                <span className="text-sm font-medium text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-gold" : "text-success"}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* <Button
                asChild
                className={`mt-7 w-full ${
                  plan.featured
                    ? "bg-brand text-primary-foreground hover:bg-brand-dark"
                    : "bg-secondary text-brand-dark hover:bg-brand hover:text-primary-foreground"
                }`}
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
