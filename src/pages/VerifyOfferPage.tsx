import React from 'react';
import { PageView } from '../types.ts';
import { OfferVerification } from '../components/OfferVerification.tsx';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Building2 } from 'lucide-react';

interface VerifyOfferPageProps {
  onNavigate: (page: PageView, params?: any) => void;
}

export const VerifyOfferPage: React.FC<VerifyOfferPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Page Header Banner */}
      <section className="relative border-b border-slate-200 pt-12 pb-12 px-6 lg:px-14 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-200/60 rounded-full text-indigo-700 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Candidate Assurance &amp; Verification Registry</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Verify Your Official Offer Letter.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Confirm the authenticity, current approval status, and issuing organization details of your offer letter in real time using your reference number.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <button
                onClick={() => onNavigate('career')}
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-800 text-xs uppercase tracking-wider font-bold rounded-xl transition-all shadow-xs"
              >
                <span>Explore Career Page</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Verification Lookup Area */}
      <section className="py-12 lg:py-16 px-6 lg:px-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <OfferVerification />

          {/* Assurance Highlights */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">Real-Time Status</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Immediately confirms whether your offer record is Approved, Sent, or Draft directly from the issuer.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">Verified Issuer Profile</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Displays the official hiring organization name and authorized HR contact channels for transparency.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-2">
              <Lock className="w-5 h-5 text-slate-700" />
              <h3 className="text-sm font-bold text-slate-900">Protected Document View</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Review your official offer document securely inside the embedded viewer without third-party redirects.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
