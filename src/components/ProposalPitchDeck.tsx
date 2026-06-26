import React, { useState, useMemo } from 'react';
import { PitchConfig } from '../types';
import { BUSINESS_INFO, PITCH_PROPOSAL_TEXT } from '../data';
import { Briefcase, Calculator, MailOpen, TrendingUp, DollarSign, Copy, Check, Info, Award, HelpCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProposalPitchDeckProps {
  onClose?: () => void;
}

export default function ProposalPitchDeck({ onClose }: ProposalPitchDeckProps) {
  const [activeTab, setActiveTab] = useState<'calculator' | 'letter' | 'packages' | 'seo'>('calculator');
  const [copiedText, setCopiedText] = useState(false);

  // ROI Calculator Parameters
  const [config, setConfig] = useState<PitchConfig>({
    upfrontPrice: 1200,
    monthlyRetainer: 99,
    averageOrderValue: 24.50, // Average cost of bakery brunch order
    newCustomersPerDay: 3, // Very conservative estimate from organic SEO + Maps
    maintenanceMonths: 12
  });

  const roiCalculations = useMemo(() => {
    const additionalDailyRevenue = config.newCustomersPerDay * config.averageOrderValue;
    const additionalMonthlyRevenue = additionalDailyRevenue * 30.4;
    const additionalYearlyRevenue = additionalDailyRevenue * 365;

    // Total cost over 1 year
    const totalFirstYearCost = config.upfrontPrice + (config.monthlyRetainer * 12);
    // Break-even on upfront design fee (days of new revenue to recover upfront cost)
    const breakEvenDays = additionalDailyRevenue > 0 
      ? Math.ceil(config.upfrontPrice / additionalDailyRevenue) 
      : 0;

    const netFirstYearProfit = additionalYearlyRevenue - totalFirstYearCost;
    const returnOnInvestmentFactor = totalFirstYearCost > 0 
      ? (netFirstYearProfit / totalFirstYearCost) * 100 
      : 0;

    return {
      additionalDailyRevenue,
      additionalMonthlyRevenue,
      additionalYearlyRevenue,
      totalFirstYearCost,
      breakEvenDays,
      netFirstYearProfit,
      returnOnInvestmentFactor
    };
  }, [config]);

  const copyProposalLetter = () => {
    const text = `Subject: Proposal to double Savor's local weekend bookings & capture catering revenue

Dear Owner of Savor Artisan Bakery & Cafe,

I visited Savor recently and was absolutely blown away by the texture of your 48-hour Country Sourdough and the rich aroma of your single-origin cortado. You have created something truly remarkable.

However, I noticed that Savor is missing out on substantial revenue due to a few digital blindspots:
1. Third-Party Commission Fees: Directing customers to Yelp or OpenTable leads to substantial booking and commission charges.
2. Catering Friction: Corporate event organizers can't calculate estimated costs online, leading to phone tag and lost high-ticket sales.
3. Local SEO: Competitor bakeries are claiming local search traffic simply by having faster, optimized websites.

I have custom-designed a high-conversion digital flagship for Savor that solves this:
- Handcrafted Premium Aesthetics: A fast, mobile-friendly design that mirrors the organic, premium quality of your loaves.
- Direct Reservation Booking: Enables zero-commission bookings directly, building your own customer ledger.
- Sourdough Catering Estimator: An interactive cost calculator that pre-qualifies and drives lucrative local office breakfasts on autopilot.

By attracting just 3 new customers per day, this website pays for itself in less than 17 days and drives an additional $26,000 in revenue in its first year.

I would love to set up a quick 10-minute coffee chat to show you the live, working demo. No obligation at all—I just want to help a local favorite grow.

Warm regards,
[Your Name]
Web Developer & Digital Strategist`;

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="bg-stone-900 text-white rounded-3xl overflow-hidden border border-stone-800 shadow-2xl">
      
      {/* Upper header */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 px-6 py-8 border-b border-stone-800">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider font-sans mb-2">
              <Briefcase className="w-3.5 h-3.5" /> Monetization Pitch Platform
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">Client Pitch & Business Proposal</h2>
            <p className="text-stone-300 text-xs sm:text-sm mt-1.5 max-w-xl font-sans leading-relaxed">
              Learn how to pitch this exact project to local businesses, demonstrate clear ROI, and transition from writing code to securing monthly retainers.
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-xl text-xs font-semibold self-start sm:self-center transition-all cursor-pointer"
            >
              Exit Pitch View
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-800 overflow-x-auto scrollbar-none bg-stone-950/40">
        {[
          { id: 'calculator', label: 'ROI Financial Simulator', icon: Calculator },
          { id: 'letter', label: 'The Perfect Pitch Letter', icon: MailOpen },
          { id: 'packages', label: 'Earning Packages', icon: Award },
          { id: 'seo', label: 'Local Growth Playbook', icon: TrendingUp }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'border-amber-500 text-amber-400 bg-stone-900/40'
                : 'border-transparent text-stone-400 hover:text-stone-200 hover:bg-stone-900/10'
            }`}
          >
            <tab.icon className="w-4 h-4 shrink-0" /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content Box */}
      <div className="p-6 sm:p-8">
        
        {/* TAB 1: ROI Financial Simulator */}
        {activeTab === 'calculator' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Controls Column */}
              <div className="lg:col-span-6 bg-stone-950/40 border border-stone-800 p-5 sm:p-6 rounded-2xl space-y-6">
                <h3 className="text-base font-bold font-serif text-white mb-4 flex items-center gap-2 border-b border-stone-800 pb-2">
                  <Calculator className="w-4 h-4 text-amber-400" /> Simulator Controls
                </h3>

                {/* Upfront Price */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-sans">
                      Your Upfront Design Fee ($)
                    </label>
                    <span className="text-sm font-bold font-mono text-amber-400">${config.upfrontPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="3000"
                    step="100"
                    value={config.upfrontPrice}
                    onChange={(e) => setConfig({ ...config, upfrontPrice: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-stone-800 rounded-lg"
                  />
                  <span className="text-[10px] text-stone-500 block mt-1">Recommended market value for custom-coded local business web design.</span>
                </div>

                {/* Monthly Retainer */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-sans">
                      Monthly Retainer / Support ($)
                    </label>
                    <span className="text-sm font-bold font-mono text-amber-400">${config.monthlyRetainer}/mo</span>
                  </div>
                  <input
                    type="range"
                    min="29"
                    max="299"
                    step="10"
                    value={config.monthlyRetainer}
                    onChange={(e) => setConfig({ ...config, monthlyRetainer: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-stone-800 rounded-lg"
                  />
                  <span className="text-[10px] text-stone-500 block mt-1">For hosting, security, updating menus, and handling backup data.</span>
                </div>

                {/* Average Brunch Order value */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-sans">
                      Average Order Value (AOV)
                    </label>
                    <span className="text-sm font-bold font-mono text-amber-400">${config.averageOrderValue.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="60"
                    step="0.5"
                    value={config.averageOrderValue}
                    onChange={(e) => setConfig({ ...config, averageOrderValue: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-stone-800 rounded-lg"
                  />
                  <span className="text-[10px] text-stone-500 block mt-1">Typical spend of a table of 2 at Savor (Specialty coffee + 2 brunch toasts).</span>
                </div>

                {/* Customers attracted per day */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider font-sans">
                      New Customers Attracted Per Day
                    </label>
                    <span className="text-sm font-bold font-mono text-amber-400">{config.newCustomersPerDay} tables/day</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={config.newCustomersPerDay}
                    onChange={(e) => setConfig({ ...config, newCustomersPerDay: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer h-1.5 bg-stone-800 rounded-lg"
                  />
                  <span className="text-[10px] text-stone-500 block mt-1">Extra customers captured via Google Search optimization + direct web booking.</span>
                </div>

              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-6 bg-stone-950 p-6 sm:p-8 rounded-3xl space-y-6 border border-stone-850 shadow-inner">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 font-sans">Calculated Growth Metrics</span>
                <h3 className="text-xl font-bold font-serif -mt-4 text-white border-b border-white/10 pb-4">Financial Projections</h3>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl">
                    <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1 font-sans">New Monthly Revenue</span>
                    <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">${roiCalculations.additionalMonthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl">
                    <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1 font-sans">New Annual Revenue</span>
                    <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">${roiCalculations.additionalYearlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl">
                    <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1 font-sans">Break-Even Point</span>
                    <span className="text-lg sm:text-xl font-bold text-amber-400 font-mono">{roiCalculations.breakEvenDays} Days</span>
                  </div>
                  <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl">
                    <span className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1 font-sans">First-Year Net Return</span>
                    <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">${roiCalculations.netFirstYearProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>

                {/* ROI Statement block */}
                <div className="bg-stone-900/60 border border-stone-800 p-4 rounded-2xl flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-stone-300 font-sans leading-relaxed">
                    <strong className="text-white block mb-0.5">The Core Sales Angle:</strong>
                    "By investing <span className="font-bold text-white">${config.upfrontPrice} upfront</span>, your bakery captures <span className="font-bold text-emerald-400">${roiCalculations.additionalMonthlyRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })} in brand-new high-margin revenue every month</span>. You break even on your digital investment in just <span className="font-bold text-amber-400">{roiCalculations.breakEvenDays} days</span>, after which the website functions as a pure 100% margin asset."
                  </div>
                </div>

                {/* Retainer ROI */}
                <div className="bg-amber-950/40 border border-amber-900/50 p-4 rounded-2xl flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-200 font-sans leading-relaxed">
                    <strong className="text-white block mb-0.5">The Retainer Justification:</strong>
                    At <span className="font-bold text-white">${config.monthlyRetainer}/month</span>, the client only needs <span className="font-bold text-amber-400">just {(config.monthlyRetainer / config.averageOrderValue).toFixed(1)} additional order per month</span> to cover your recurring retainer. You handle all digital updates so they can focus on their sourdough.
                  </div>
                </div>

              </div>

            </div>

            {/* Explainer footer */}
            <div className="bg-stone-950/40 border border-stone-800/80 p-5 rounded-2xl">
              <span className="text-xs uppercase font-bold tracking-wider text-amber-400 font-sans block mb-1">💰 How to use this data with real clients:</span>
              <p className="text-stone-400 text-xs leading-relaxed font-sans">
                Never pitch a website as "10 pages with a home button." Local business owners care about <strong>Cash Flow, Time, and Customer Capture</strong>. Open this interactive calculator during your pitch, input their realistic average ticket size, and show them exactly when they break even. It shifts the conversation from a "cost" to an "investment."
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Pitch Letter */}
        {activeTab === 'letter' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-2">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">The Cold Outreach Email Template</h3>
                <p className="text-stone-400 text-xs font-sans">Highly personalized, value-first, zero-friction email template to send to local business owners.</p>
              </div>
              <button
                id="copy-proposal-letter-btn"
                onClick={copyProposalLetter}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-600 border border-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-amber-900/10"
              >
                {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedText ? 'Copied Proposal!' : 'Copy Template'}
              </button>
            </div>

            {/* Letter Preview Block */}
            <div className="bg-stone-950 p-6 rounded-2xl border border-stone-850 font-sans text-xs sm:text-sm text-stone-300 space-y-4 max-h-[420px] overflow-y-auto leading-relaxed whitespace-pre-wrap select-all">
{`Subject: Proposal to double Savor's local weekend bookings & capture catering revenue

Dear Owner of Savor Artisan Bakery & Cafe,

I visited Savor recently and was absolutely blown away by the texture of your 48-hour Country Sourdough and the rich aroma of your single-origin cortado. You have created something truly remarkable.

However, I noticed that Savor is missing out on substantial revenue due to a few digital blindspots:
1. Third-Party Commission Fees: Directing customers to Yelp or OpenTable leads to substantial booking and commission charges.
2. Catering Friction: Corporate event organizers can't calculate estimated costs online, leading to phone tag and lost high-ticket sales.
3. Local SEO: Competitor bakeries are claiming local search traffic simply by having faster, optimized websites.

I have custom-designed a high-conversion digital flagship for Savor that solves this:
- Handcrafted Premium Aesthetics: A fast, mobile-friendly design that mirrors the organic, premium quality of your loaves.
- Direct Reservation Booking: Enables zero-commission bookings directly, building your own customer ledger.
- Sourdough Catering Estimator: An interactive cost calculator that pre-qualifies and drives lucrative local office breakfasts on autopilot.

By attracting just 3 new customers per day, this website pays for itself in less than 17 days and drives an additional $26,000 in revenue in its first year.

I would love to set up a quick 10-minute coffee chat to show you the live, working demo. No obligation at all—I just want to help a local favorite grow.

Warm regards,
[Your Name]
Web Developer & Digital Strategist`}
            </div>

            <div className="bg-amber-950/20 border border-amber-900/40 p-4 rounded-xl flex items-start gap-2.5">
              <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-200 font-sans leading-relaxed">
                <span className="font-semibold block text-white mb-0.5">💡 Pitch Pro-Tip (Value First):</span>
                Real business owners get bombarded with generic spam. By starting with a <strong>genuine compliment about their actual product</strong> (their sourdough, sourdough crust, or espresso roast), you prove you are a real local customer. By attaching a <strong>live working link to this functional demo</strong>, you eliminate the risk and build massive immediate authority.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Earning Packages */}
        {activeTab === 'packages' && (
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto mb-4">
              <h3 className="text-lg font-bold font-serif text-white">Choose Your Business Model</h3>
              <p className="text-stone-400 text-xs font-sans mt-1">These are the three standard pricing structures used by elite solo developers to scale their agency operations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Upfront + Retainer */}
              <div className="bg-stone-950/60 border border-stone-800 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Traditional</span>
                  <h4 className="text-base font-serif font-bold text-white mt-1">Upfront + Retainer</h4>
                  <div className="my-3.5 text-2xl font-bold font-mono text-white">
                    $1,200 <span className="text-xs font-sans text-stone-400">upfront</span> <br />
                    <span className="text-lg text-emerald-400 font-semibold font-mono">+$99<span className="text-xs font-sans text-stone-400">/mo support</span></span>
                  </div>
                  <ul className="space-y-2 text-xs text-stone-400 font-sans list-disc list-inside border-t border-stone-850 pt-3 mt-3">
                    <li>Custom React/Vite development</li>
                    <li>Full SEO optimization</li>
                    <li>Interactive Booking & Catering forms</li>
                    <li>Monthly content changes (menus)</li>
                    <li>Server hosting & domain SSL setup</li>
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-850 text-[10px] text-stone-500 font-sans">
                  Best for clients with marketing budgets who want to own the digital asset outright.
                </div>
              </div>

              {/* Card 2: Zero-Down Subscription */}
              <div className="bg-amber-950/20 border border-amber-900/40 p-5 rounded-2xl flex flex-col justify-between relative">
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-amber-500 text-stone-950 font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Highest Conversion
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Low Friction</span>
                  <h4 className="text-base font-serif font-bold text-white mt-1">Direct Subscription</h4>
                  <div className="my-3.5 text-2xl font-bold font-mono text-white">
                    $0 <span className="text-xs font-sans text-stone-400">upfront</span> <br />
                    <span className="text-lg text-emerald-400 font-semibold font-mono">$149<span className="text-xs font-sans text-stone-400">/month</span></span>
                  </div>
                  <ul className="space-y-2 text-xs text-stone-300 font-sans list-disc list-inside border-t border-amber-900/30 pt-3 mt-3">
                    <li>Zero upfront capital required</li>
                    <li>12-Month minimum contract lock</li>
                    <li>Unlimited text/menu updates</li>
                    <li>Continuous SEO adjustments</li>
                    <li>Hosting + Domain Included</li>
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-amber-900/30 text-[10px] text-amber-200/60 font-sans">
                  The ultimate sales hook. Extremely easy for small businesses to say yes to a minor monthly budget.
                </div>
              </div>

              {/* Card 3: Enterprise Add-ons */}
              <div className="bg-stone-950/60 border border-stone-800 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Premium Scale</span>
                  <h4 className="text-base font-serif font-bold text-white mt-1">Catering / SaaS Addon</h4>
                  <div className="my-3.5 text-2xl font-bold font-mono text-white">
                    $800 <span className="text-xs font-sans text-stone-400">flat fee</span> <br />
                    <span className="text-lg text-emerald-400 font-semibold font-mono">+$49<span className="text-xs font-sans text-stone-400">/mo per module</span></span>
                  </div>
                  <ul className="space-y-2 text-xs text-stone-400 font-sans list-disc list-inside border-t border-stone-850 pt-3 mt-3">
                    <li>Interactive Custom Catering Quote builder</li>
                    <li>Google Analytics customer flow dashboards</li>
                    <li>Custom staff management scheduling</li>
                    <li>Automated email marketing flows</li>
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-850 text-[10px] text-stone-500 font-sans">
                  Perfect for selling upgrades after delivering the core website. Build confidence, then upsell utility!
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: Local SEO Playbook */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-bold text-white mb-3">How to Guarantee Page #1 on Google Maps & Search</h3>
            <p className="text-stone-400 text-xs font-sans -mt-3">A website is useless if customers can't find it. Package these search optimization services alongside your build to charge double.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-stone-950 p-5 rounded-xl border border-stone-850">
                <span className="text-amber-400 text-xs font-bold font-mono block mb-1">Step 1: Google Business Profile Optimization</span>
                <p className="text-stone-300 text-xs leading-relaxed font-sans">
                  Claim their Google Map listing. Ensure the exact address matches our website metadata. Sync business hours with our live hours module. Add high-contrast pictures of Savor's sourdough crust and specialty oat latte.
                </p>
              </div>

              <div className="bg-stone-950 p-5 rounded-xl border border-stone-850">
                <span className="text-amber-400 text-xs font-bold font-mono block mb-1">Step 2: Semantic Sourdough SEO Structure</span>
                <p className="text-stone-300 text-xs leading-relaxed font-sans">
                  Embed localized schema structured JSON-LD into the website head. Use tags like "Artisanal bakery San Francisco", "best sourdough Walnut Street", and "organic brunch cafe" as h2 elements so search crawlers rank Savor above standard chains.
                </p>
              </div>

              <div className="bg-stone-950 p-5 rounded-xl border border-stone-850">
                <span className="text-amber-400 text-xs font-bold font-mono block mb-1">Step 3: Direct-to-Site Review Funnel</span>
                <p className="text-stone-300 text-xs leading-relaxed font-sans">
                  Create a custom QR code flyer for Savor's cashier counter directing customers straight to the website's review section. Fast review accumulation on Google Maps boosts rank algorithm scores by 40% in weeks.
                </p>
              </div>

              <div className="bg-stone-950 p-5 rounded-xl border border-stone-850">
                <span className="text-amber-400 text-xs font-bold font-mono block mb-1">Step 4: Speed and Core Web Vitals</span>
                <p className="text-stone-300 text-xs leading-relaxed font-sans">
                  Google heavily demotes heavy WordPress websites that load slowly on mobile networks. By building this site in handcrafted <strong>React + Vite</strong> with compressed CSS, we load in sub-0.5 seconds, instantly siphoning rankings from competitor templates.
                </p>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
