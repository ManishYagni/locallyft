export default function FounderNote() {
  return (
    <section className="py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2 text-center">A Note From Our Founder</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12 text-center leading-snug">
          Why I Built Locallyft
        </h2>

        <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-8 md:p-12">
          <div className="absolute -top-5 left-10 text-blue-800 text-8xl font-serif leading-none select-none">&ldquo;</div>

          <div className="space-y-6 text-slate-300 text-lg leading-relaxed relative z-10">
            <p>Local businesses are the heartbeat of every community. They are the barber who knows your name, the diner where families celebrate milestones, the mechanic who gives you an honest price, the boutique that carries something you can't find anywhere else.</p>
            <p>These businesses don't just create jobs — they create identity. They shape the character of a neighborhood. They keep money circulating within the community, funding schools, sponsoring little league teams, and supporting neighbors in times of need.</p>
            <p>But right now, thousands of them are quietly disappearing — not because they offer a bad product or bad service, but simply because no one can find them online. People are searching on Google every single day for exactly what these businesses offer, and because there's no website, no Google listing, no digital presence — the customer goes somewhere else.</p>
            <p>I believe we all have a responsibility in this. As consumers, we can choose local first. And as someone with the skills to help — I felt it was wrong not to use them.</p>
            <p>That's why I started Locallyft. Not to build another agency. But to give every hardworking local business owner the same fighting chance online that big brands take for granted. Modern technology, honest pricing, and someone who actually cares about your success — not just your invoice.</p>
            <p className="font-medium text-slate-100">If you own a local business, I want to help you. Your community needs you to survive.</p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              MY
            </div>
            <div>
              <div className="text-slate-100 font-bold text-base">Manish Yagni</div>
              <div className="text-blue-600 text-sm">Founder, Locallyft</div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-slate-500 text-base italic leading-relaxed text-center">
            &ldquo;Every time a local business closes, a community loses a little piece of itself. Every time one thrives, everyone around it benefits.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
