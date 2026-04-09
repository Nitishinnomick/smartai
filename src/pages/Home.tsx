import React from 'react';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-screen-2xl mx-auto px-8 py-12">
        {/* Hero AI Search Interface */}
        <section className="mb-20 text-center max-w-4xl mx-auto">
          <h1 className="font-headline text-5xl md:text-6xl text-primary mb-6 tracking-tight">
            Legal Insight, <span className="text-secondary italic">Redefined.</span>
          </h1>
          <p className="text-on-surface-variant text-lg mb-10 font-body max-w-2xl mx-auto">
            Consult Morocco's legislative framework using natural language. Draft documents, prep for exams, or research precedents with AI-powered precision.
          </p>
          <div className="relative group">
            <div className="editorial-shadow rounded-xl bg-surface-container-lowest overflow-hidden transition-all focus-within:ring-2 focus-within:ring-secondary/20">
              <div className="flex items-center px-6 py-4 space-x-4 border-b border-outline-variant/10">
                <span className="material-symbols-outlined text-secondary">smart_toy</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body text-lg placeholder:text-outline-variant"
                  placeholder="Ask about the Moroccan Family Code or draft a lease agreement..."
                  type="text"
                />
                <button className="primary-gradient text-on-primary px-6 py-2 rounded-lg font-medium flex items-center space-x-2 active:scale-95 transition-transform">
                  <span>Consult</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2 px-6 py-4 bg-surface-container-low">
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mr-2 self-center">Quick Actions:</span>
                <button className="bg-surface-container-highest hover:bg-secondary-container hover:text-on-secondary-container transition-colors px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">gavel</span> Case Law Search
                </button>
                <button className="bg-surface-container-highest hover:bg-secondary-container hover:text-on-secondary-container transition-colors px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">description</span> Draft Notary Doc
                </button>
                <button className="bg-surface-container-highest hover:bg-secondary-container hover:text-on-secondary-container transition-colors px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">school</span> Bar Exam Prep
                </button>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-on-surface-variant/60">
              <span className="material-symbols-outlined text-sm">info</span>
              <p className="text-[10px] uppercase tracking-tighter font-semibold">AI Assistant: Verification of specific Moroccan Dahirs is recommended for critical filings.</p>
            </div>
          </div>
        </section>

        {/* Bento Grid: Modules */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-20">
          {/* Moroccan Codes & Laws Module (Bento 8 cols) */}
          <div className="md:col-span-8 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <h2 className="font-headline text-3xl text-primary mb-2">Moroccan Codes & Laws</h2>
              <p className="text-on-surface-variant font-body mb-6 max-w-md">Real-time access to the Bulletin Officiel and all codified Moroccan legislation from Civil to Penal.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-4 rounded-lg hover:translate-x-1 transition-transform cursor-pointer">
                  <p className="text-xs font-bold text-secondary mb-1">Dahir No. 1-58-250</p>
                  <h4 className="font-semibold text-primary">Code of Obligations and Contracts</h4>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-lg hover:translate-x-1 transition-transform cursor-pointer">
                  <p className="text-xs font-bold text-secondary mb-1">Moudawana</p>
                  <h4 className="font-semibold text-primary">The Family Code</h4>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-[200px]">menu_book</span>
            </div>
          </div>

          {/* Citizen Priority Actions (Bento 4 cols) */}
          <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col">
            <span className="material-symbols-outlined text-secondary text-4xl mb-4">bolt</span>
            <h2 className="font-headline text-2xl mb-4">Citizen Priority</h2>
            <ul className="space-y-4 flex-grow">
              <li className="flex items-center gap-3 group cursor-pointer">
                <span className="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-secondary text-sm font-bold">01</span>
                <span className="text-sm font-medium border-b border-white/10 w-full py-1 group-hover:border-secondary transition-colors">Notary Property Transfer</span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <span className="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-secondary text-sm font-bold">02</span>
                <span className="text-sm font-medium border-b border-white/10 w-full py-1 group-hover:border-secondary transition-colors">Commercial Lease Draft</span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <span className="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-secondary text-sm font-bold">03</span>
                <span className="text-sm font-medium border-b border-white/10 w-full py-1 group-hover:border-secondary transition-colors">Divorce Filing Template</span>
              </li>
            </ul>
            <button className="mt-8 border border-outline-variant/30 px-4 py-2 rounded text-sm hover:bg-white/5 transition-colors">View All Documents</button>
          </div>

          {/* Case Law Module (Bento 4 cols) */}
          <div className="md:col-span-4 bg-surface-container-highest rounded-xl p-8">
            <h3 className="font-headline text-2xl text-primary mb-4">Judicial Precedents</h3>
            <p className="text-sm text-on-surface-variant mb-6 italic">Cross-referencing Moroccan Cassation Court with French Civil rulings.</p>
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <img
                  alt="Legal archives"
                  className="w-20 h-20 rounded-lg object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsO1R5L-CAmsPoL8PsAruGpQP8kbUbc__G0xwjUAN4WypA2cPv4w2UdZcAK1BNfY_bvM3_SBEWtGsjqmer_oO9k6DyilveoNfDCDM6WnLOsU04sWZtWODj6UqLkisv7AY29LBWrfBlbyWLSw-mqXCOq5yhbzSV82LmUxso3nDNuHxRgo2FqEFl-BP-zol9HbeQQPSa9nTtLw7gJRVCMp23AzqlG7R98gWJWVnFqZbARVjEDdMUal4Fy68RRITH6hNDV4xJxspSl4g"
                />
                <div>
                  <span className="text-[10px] font-bold bg-secondary/10 text-secondary px-2 py-0.5 rounded">RECENT</span>
                  <h5 className="text-xs font-bold text-primary mt-1">Cassation Decree No. 442</h5>
                  <p className="text-[10px] text-on-surface-variant leading-tight mt-1">Liability in digital transactions: Analysis of Moroccan E-Commerce law...</p>
                </div>
              </div>
            </div>
          </div>

          {/* Student & Lawyer Dual Section (Bento 8 cols) */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Section */}
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-headline text-xl text-primary">Student Center</h3>
                <span className="material-symbols-outlined text-secondary">history_edu</span>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs p-2 bg-surface-container-lowest rounded">
                  <span>Civil Law Quiz #12</span>
                  <span className="text-secondary font-bold">Start</span>
                </div>
                <div className="flex items-center justify-between text-xs p-2 bg-surface-container-lowest rounded">
                  <span>S3 Constitutional Summary</span>
                  <span className="material-symbols-outlined text-sm">download</span>
                </div>
              </div>
              <p className="text-[11px] text-on-surface-variant mt-auto">450+ Moroccan students prepped for the 2024 Bar Exam this month.</p>
            </div>
            {/* Lawyer Section */}
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-headline text-xl text-primary">Professional Suite</h3>
                <span className="material-symbols-outlined text-secondary">work</span>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs p-2 bg-surface-container-lowest rounded">
                  <span>Articles of Association (SARL)</span>
                  <span className="material-symbols-outlined text-sm">edit</span>
                </div>
                <div className="flex items-center justify-between text-xs p-2 bg-surface-container-lowest rounded">
                  <span>Compliance Check: Data Privacy</span>
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                </div>
              </div>
              <p className="text-[11px] text-on-surface-variant mt-auto">Premium templates updated with 2024 tax regulation changes.</p>
            </div>
          </div>
        </div>

        {/* Featured Section: Trust & Confidence */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold tracking-widest rounded mb-4 uppercase">The Precedent-Setter</span>
            <h2 className="font-headline text-4xl text-primary mb-6 leading-tight">AI with Judicial Integrity.</h2>
            <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">
              Our LLM is fine-tuned on Moroccan Jurisprudence. It doesn't just predict text; it cites articles from the <span className="text-primary font-bold">Dahir</span>, references recent Supreme Court rulings, and understands the linguistic nuances of Moroccan legal terminology.
            </p>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">verified_user</span>
                <span className="text-xs font-bold text-primary">Certified Sources</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">shield</span>
                <span className="text-xs font-bold text-primary">GDPR & CNDP Compliant</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden editorial-shadow">
              <img
                alt="Lawyer working on documents"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0TKchzEMUaP-uuJ3wqwgjLJjpMTtGAmfZZ3xInkPpeYqU4Dzqeo8_Sap0MOBrBoB-o83elSMRiZPLiYzRXy9oNI24BPj2vLNvGhlDgGlaGU7G-x6YfcAyBKjt1SiVWe_Z3fMLTsckMKzQ9dXe1el6u4v2en0DehG-Rkfak1vc8NP4h2LTpgnYKFk63E7zQv9LvzZXsraooBXKOf5OtjU_Egdrr7YIs1GBaYPfGXv2c53mORayfaNK3SyKoyPaDBjWN6PZ3X5-L6w"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-secondary text-on-secondary p-6 rounded-xl editorial-shadow max-w-[200px]">
              <p className="font-headline text-lg italic">"The future of Moroccan law is digital."</p>
              <p className="text-[10px] mt-2 opacity-80 uppercase font-bold">— Me. El Alami</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Home;
