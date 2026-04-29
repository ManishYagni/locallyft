'use client';

import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('https://formspree.io/f/xlgoqvvo', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-indigo-900/20 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Get Started</p>
        <h2 className="text-3xl font-bold text-slate-100 mb-3">Let's Grow Your Business</h2>
        <div className="w-16 h-1 bg-blue-600 mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-300 text-lg leading-relaxed mb-4">
              Tell us about your business and what you're trying to achieve. We'll get back to you within 24 hours with a free consultation.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-8">
              Whether you need a new website, want to rank higher on Google, or just want a second opinion on your digital presence — we're happy to help.
            </p>

            <div className="space-y-4">
              <a href="mailto:manishyagni24@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group">
                <div className="w-11 h-11 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-900/40 transition-colors border border-slate-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Email us directly</div>
                  <span className="text-base font-medium">manishyagni24@gmail.com</span>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-400">
                <div className="w-11 h-11 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">Response time</div>
                  <span className="text-base font-medium">Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-7 border border-slate-700 space-y-5">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5" htmlFor="name">Your Name</label>
              <input id="name" name="name" type="text" required placeholder="Jane Smith" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-base" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5" htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" required placeholder="jane@yourbusiness.com" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-base" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5" htmlFor="business">Business Name</label>
              <input id="business" name="business" type="text" placeholder="Your Business Name" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-base" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5" htmlFor="phone">Phone Number</label>
              <input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors text-base" />
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1.5" htmlFor="message">What do you need help with?</label>
              <textarea id="message" name="message" rows={4} placeholder="Tell us about your business and what you're looking to achieve online..." className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none text-base" />
            </div>

            {status === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-lg px-5 py-4 text-green-700 text-sm font-medium text-center">
                Message sent! We'll get back to you within 24 hours.
              </div>
            ) : (
              <>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors text-base"
                >
                  {status === 'submitting' ? 'Sending...' : "Send Message — It's Free"}
                </button>
                {status === 'error' && (
                  <p className="text-red-500 text-sm text-center">Something went wrong. Please try again or email us directly.</p>
                )}
                <p className="text-slate-500 text-sm text-center">No commitments. We'll respond within 24 hours.</p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
