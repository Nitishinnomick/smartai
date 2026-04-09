import React from 'react';
import Layout from '../components/Layout';
import SideNavBar from '../components/SideNavBar';

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <div className="flex">
        <SideNavBar />
        <main className="flex-1 lg:ml-72 p-8 max-w-full overflow-hidden">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary tracking-tight mb-2">Legal Drafting & Analysis</h1>
              <p className="text-on-surface-variant text-lg">Manage your templates, analyze contracts, and leverage AI-powered Moroccan case law research.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2.5 bg-surface-container-low text-primary rounded-md font-medium border border-outline-variant/20 hover:bg-surface-container-high transition-all">Upload Scan</button>
              <button className="px-6 py-2.5 bg-secondary text-white rounded-md font-medium shadow-lg shadow-secondary/20 hover:scale-[1.02] transition-transform">Drafting Studio</button>
            </div>
          </div>

          {/* Bento Grid Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
            {/* Document Templates Library */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-headline text-2xl text-primary">Template Library</h3>
                <span className="text-secondary font-medium text-sm flex items-center gap-1 cursor-pointer">
                  View All <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-lg border border-outline-variant/15 hover:border-secondary transition-all cursor-pointer group">
                  <span className="material-symbols-outlined text-secondary mb-3">business_center</span>
                  <h4 className="font-bold text-primary mb-1">Corporate</h4>
                  <p className="text-xs text-on-surface-variant">Shareholder agreements, Articles of association.</p>
                  <div className="mt-4 flex gap-2 items-center text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm">add</span> Start Draft
                  </div>
                </div>
                <div className="p-5 rounded-lg border border-outline-variant/15 hover:border-secondary transition-all cursor-pointer group bg-surface-container-low/30">
                  <span className="material-symbols-outlined text-secondary mb-3">gavel</span>
                  <h4 className="font-bold text-primary mb-1">Court Filings</h4>
                  <p className="text-xs text-on-surface-variant">Civil petitions, Appellate briefs, Motions.</p>
                  <div className="mt-4 flex gap-2 items-center text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm">add</span> Start Draft
                  </div>
                </div>
                <div className="p-5 rounded-lg border border-outline-variant/15 hover:border-secondary transition-all cursor-pointer group">
                  <span className="material-symbols-outlined text-secondary mb-3">assignment_turned_in</span>
                  <h4 className="font-bold text-primary mb-1">Commercial</h4>
                  <p className="text-xs text-on-surface-variant">Vendor contracts, Non-disclosure agreements.</p>
                  <div className="mt-4 flex gap-2 items-center text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-sm">add</span> Start Draft
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analysis Stats */}
            <div className="md:col-span-4 bg-primary text-white rounded-xl p-8 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-headline text-2xl text-primary-fixed mb-6">Risk Insights</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-primary-fixed-dim">Compliance Score</span>
                    <span className="text-2xl font-headline text-secondary-fixed">94%</span>
                  </div>
                  <div className="w-full bg-primary-container h-1.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full w-[94%]"></div>
                  </div>
                  <p className="text-xs text-on-primary-container leading-relaxed">Based on 12 recent contract uploads. 3 potential clauses identified for review in "Commercial Lease - Casabanca HQ".</p>
                  <button className="w-full py-3 bg-primary-container border border-primary-fixed-dim/20 rounded-md text-sm font-bold hover:bg-primary-fixed-dim/10 transition-colors">Generate Risk Report</button>
                </div>
              </div>
              {/* Decorative Element */}
              <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Side-by-Side Interface */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-outline-variant"></span>
              <h2 className="font-headline text-xl text-primary">Drafting Studio</h2>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-px bg-outline-variant/20 rounded-xl overflow-hidden border border-outline-variant/20">
              {/* Draft Area */}
              <div className="bg-surface-container-lowest p-8 min-h-[600px]">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-widest rounded">Draft v2.4</span>
                  <div className="flex gap-2">
                    <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">save</span>
                    <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">print</span>
                  </div>
                </div>
                <div className="prose prose-slate max-w-none">
                  <h2 className="font-serif text-2xl mb-4">SERVICE LEVEL AGREEMENT</h2>
                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">This Agreement is made on this 14th day of October, 2024, between <strong>TechSolutions S.A.R.L.</strong>, located at Casablanca Technopark, and <strong>Atlas Logistics</strong>...</p>
                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed italic bg-secondary-container/10 p-3 rounded-lg border-l-4 border-secondary">4.2 The Provider shall ensure an uptime of 99.9% for all critical services described in Appendix A. Failure to meet this target for two consecutive months shall entitle the Client to terminate this agreement with seven (7) days notice.</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">5.1 Limitation of Liability. The Provider's total liability under this agreement shall not exceed the total fees paid by the Client in the six months preceding the claim...</p>
                </div>
                <div className="mt-8 border-t border-outline-variant/10 pt-6">
                  <div className="flex gap-4">
                    <input className="flex-1 bg-surface-container-low border-none rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-secondary" placeholder="Ask AI to refine a clause..." type="text"/>
                    <button className="p-3 bg-secondary text-white rounded-lg"><span className="material-symbols-outlined">send</span></button>
                  </div>
                </div>
              </div>
              {/* AI Suggestions Area */}
              <div className="bg-surface-container-low p-8">
                <h4 className="font-headline text-lg text-primary mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  Smart Recommendations
                </h4>
                <div className="space-y-6">
                  {/* Suggestion 1 */}
                  <div className="bg-surface-container-lowest p-5 rounded-lg border-l-4 border-emerald-600 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-sm text-primary">Clause 4.2: Termination Trigger</h5>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">PREVENTS CONFLICT</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-4">Under Moroccan Commercial Law, a 7-day termination notice for 'two consecutive months' may be considered abusive if not clearly defined. I suggest extending to 15 days or adding a 'Cure Period'.</p>
                    <button className="text-secondary text-xs font-bold hover:underline">Apply Revision</button>
                  </div>
                  {/* Suggestion 2 (Precedent) */}
                  <div className="bg-surface-container-lowest p-5 rounded-lg border-l-4 border-primary shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-sm text-primary">Case Law Reference</h5>
                      <span className="px-2 py-0.5 bg-primary-fixed text-primary text-[10px] font-bold rounded">MOROCCAN SUPREME COURT</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed italic mb-4">"Cour de Cassation, Case No. 442/2019: Established that limitation of liability clauses must be mutually negotiated and specifically signed to be enforceable in commercial tech services."</p>
                    <button className="text-secondary text-xs font-bold hover:underline">Cite this Case</button>
                  </div>
                  {/* Suggestion 3 (Missing) */}
                  <div className="bg-on-error-container/5 p-5 rounded-lg border-l-4 border-error shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-bold text-sm text-error">Missing Requirement</h5>
                      <span className="px-2 py-0.5 bg-error-container text-error text-[10px] font-bold rounded">URGENT</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">This draft lacks a <strong>Force Majeure</strong> clause accounting for Moroccan-specific administrative delays. Recommend adding Article 269 of the DOC.</p>
                    <button className="text-error text-xs font-bold hover:underline">Insert Standard Article 269</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default Dashboard;
