export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Freelancers &amp; Contractors
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Generate Professional Invoices{' '}
          <span className="text-[#58a6ff]">in Seconds</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Automatic tax calculations, branded templates, payment tracking, and a client portal — everything a contractor needs to get paid faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $9/mo
          </a>
          <a
            href="#pricing"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See Pricing
          </a>
        </div>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '🧾', label: 'Branded Templates' },
            { icon: '🧮', label: 'Auto Tax Calc' },
            { icon: '💳', label: 'Payment Tracking' },
            { icon: '🔗', label: 'Client Portal' },
          ].map((f) => (
            <div key={f.label} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{f.icon}</span>
              <span className="text-sm font-medium text-[#c9d1d9]">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No surprises.</p>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 shadow-lg shadow-[#58a6ff]/10">
          <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            Pro Plan
          </div>
          <div className="flex items-end justify-center gap-1 mb-2">
            <span className="text-5xl font-extrabold text-white">$9</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited invoices',
              'Automatic tax calculations by location',
              'Branded PDF export',
              'Client portal with payment status',
              'Payment tracking dashboard',
              'Email invoice delivery',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does automatic tax calculation work?',
              a: 'InvoiceForge detects your client\'s location and applies the correct tax rate automatically — including VAT, GST, and US sales tax — so you never have to look up rates manually.',
            },
            {
              q: 'Can my clients view and pay invoices online?',
              a: 'Yes. Every invoice gets a unique client portal link. Clients can view invoice details, download a PDF, and see payment status — no account required on their end.',
            },
            {
              q: 'Is there a free trial?',
              a: 'Absolutely. You can try InvoiceForge free for 7 days with full access to all features. No credit card needed to start.',
            },
          ].map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#6e7681]">
        <p>© {new Date().getFullYear()} InvoiceForge. Built for independent contractors.</p>
      </footer>
    </main>
  )
}
