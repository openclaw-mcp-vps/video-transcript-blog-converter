export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col items-center text-center gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          Content Creation Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Turn Video Transcripts into{" "}
          <span className="text-[#58a6ff]">SEO Blog Posts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          Paste a YouTube URL or upload a transcript file. Get a fully structured,
          SEO-optimized blog post with headings, bullet points, and a meta description — in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start Converting — $12/mo
        </a>
        <p className="text-sm text-[#8b949e]">No credit card required for free trial. Cancel anytime.</p>

        <div className="w-full mt-6 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">How it works</p>
          <ol className="flex flex-col gap-2 text-sm text-[#c9d1d9] list-decimal list-inside">
            <li>Paste a YouTube URL or upload your transcript (.txt / .srt)</li>
            <li>AI extracts key topics, structures headings, and writes SEO copy</li>
            <li>Copy your finished blog post or export it as Markdown / HTML</li>
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm rounded-2xl border border-[#58a6ff]/40 bg-[#161b22] p-8 flex flex-col gap-5">
          <div className="flex items-end gap-2">
            <span className="text-5xl font-extrabold text-white">$12</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              "Unlimited transcript conversions",
              "YouTube URL + file upload support",
              "SEO meta descriptions & headings",
              "Markdown & HTML export",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-sm px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "What video platforms are supported?",
              a: "You can paste any YouTube URL and the transcript is fetched automatically. You can also upload .txt or .srt transcript files from any platform."
            },
            {
              q: "How SEO-optimized are the blog posts?",
              a: "Each post includes a meta title, meta description, H2/H3 headings, keyword-rich intro, bullet-point summaries, and a conclusion — everything a modern SEO blog post needs."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your billing portal. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-5 flex flex-col gap-2">
              <p className="font-semibold text-white">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
