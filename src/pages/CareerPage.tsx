import React from 'react';
import { PageView, Job } from '../types.ts';
import { OfferVerification } from '../components/OfferVerification.tsx';
import {
  ArrowUpRight,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

interface CareerPageProps {
  onNavigate: (page: PageView, params?: any) => void;
  featuredJobs?: Job[];
  onOpenJobDetails?: (jobId: string) => void;
  onOpenApplyModal?: (job: Job) => void;
}

export const CareerPage: React.FC<CareerPageProps> = ({
  onNavigate,
  featuredJobs = [],
  onOpenJobDetails,
  onOpenApplyModal,
}) => {
  const careerTracks = [
    {
      number: '01',
      title: 'Executive Search & Advisory',
      desc: 'Lead C-suite, VP, and principal-level search mandates across North America, Europe, and APAC with direct client partner ownership.',
      tag: 'Advisory Practice',
    },
    {
      number: '02',
      title: 'Technology & AI Talent',
      desc: 'Partner with deep-tech organizations to place distributed systems architects, ML engineers, and security leaders.',
      tag: 'Technical Practice',
    },
    {
      number: '03',
      title: 'Global Mobility & Operations',
      desc: 'Coordinate cross-border onboarding, compensation structuring, and verified offer issuance across 9 international hubs.',
      tag: 'Global Operations',
    },
    {
      number: '04',
      title: 'Market Intelligence & Research',
      desc: 'Map talent ecosystems, compensation benchmarks, and sector growth trends to guide strategic enterprise hiring.',
      tag: 'Research & Data',
    },
  ];

  const hiringJourney = [
    {
      step: '01',
      title: 'Confidential Application',
      desc: 'Submit your profile or apply directly to an active mandate. Every submission is reviewed by a dedicated practice specialist.',
    },
    {
      step: '02',
      title: 'Practice & Technical Alignment',
      desc: 'Structured evaluations focused on domain mastery, leadership judgment, and long-term career trajectory.',
    },
    {
      step: '03',
      title: 'Partner & Employer Interviews',
      desc: 'Direct introductions to hiring principals with full compensation transparency and scheduling support.',
    },
    {
      step: '04',
      title: 'Verified Official Offer',
      desc: 'Receive an officially registered offer letter with a unique reference number you can authenticate at any time.',
    },
  ];

  const candidateBenefits = [
    {
      icon: Globe,
      title: 'International Mobility',
      desc: 'Access curated vacancies across Canada, New Zealand, Australia, Europe, and remote global teams.',
    },
    {
      icon: TrendingUp,
      title: 'Transparent Compensation',
      desc: 'Every role features verified salary bands, equity benchmarks, and clear progression expectations.',
    },
    {
      icon: Users,
      title: 'Dedicated Representation',
      desc: 'Work one-on-one with senior search advisors from initial conversation through final onboarding.',
    },
    {
      icon: ShieldCheck,
      title: 'Authenticated Offer Records',
      desc: 'Every official offer issued through our hiring partners can be verified online using your reference code.',
    },
  ];

  const scrollToVerification = () => {
    const el = document.getElementById('offer-verification');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const previewJobs = featuredJobs.slice(0, 6);

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* 1. HERO BANNER — MATCHING SITE DESIGN */}
      <section className="relative border-b border-slate-200 pt-14 pb-16 px-6 lg:px-14 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200/60 rounded-full text-blue-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Careers &amp; Candidate Hub</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Build an Extraordinary Career With Verified Opportunity.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Explore high-impact career pathways across global markets, learn how our transparent hiring process works, or verify your official offer letter directly below.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:justify-end gap-3">
              <button
                onClick={() => onNavigate('jobs')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-blue-600 text-white text-xs uppercase tracking-wider font-bold rounded-xl transition-colors shadow-sm"
              >
                <span>Browse Open Roles</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={scrollToVerification}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-800 text-xs uppercase tracking-wider font-bold rounded-xl transition-colors shadow-xs"
              >
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>Verify Offer</span>
              </button>
            </div>
          </div>

          {/* Trust Metrics Strip */}
          <div className="pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">95+</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Active Requisitions</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-600">9</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Global Markets</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">98%</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Retention Rate</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">100%</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Verified Offer Records</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFFER LETTER VERIFICATION & DOCUMENT LOOKUP */}
      <section
        id="offer-verification"
        className="py-16 lg:py-20 px-6 lg:px-14 bg-slate-50 border-b border-slate-200 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto">
          <OfferVerification />
        </div>
      </section>

      {/* 3. CAREER PATHWAYS & PRACTICE DIVISIONS */}
      <section className="py-16 lg:py-24 px-6 lg:px-14 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block">
                Career Tracks
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                Where exceptional professionals thrive.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              We connect senior specialists and emerging leaders with mission-critical teams across four core functional divisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerTracks.map((track) => (
              <div
                key={track.number}
                className="p-7 border border-slate-200 bg-white rounded-2xl shadow-sm space-y-4 hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-blue-600 font-bold">
                      {track.number}
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-slate-100 text-slate-700">
                      {track.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900">{track.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{track.desc}</p>
                </div>

                <button
                  onClick={() => onNavigate('jobs')}
                  className="pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  <span>Explore Roles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY PROFESSIONALS CHOOSE CAREERSPRING & HIRING PROCESS */}
      <section className="py-16 lg:py-24 px-6 lg:px-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto space-y-16">
          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {candidateBenefits.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 4-Step Hiring Process */}
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block">
                Candidate Journey
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                From application to verified offer.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hiringJourney.map((stage) => (
                <div
                  key={stage.step}
                  className="p-7 border border-slate-200 bg-white rounded-2xl shadow-sm space-y-3"
                >
                  <span className="font-mono text-xs font-bold text-blue-600 block">
                    STEP {stage.step}
                  </span>
                  <h3 className="font-bold text-lg text-slate-900">{stage.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{stage.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED CAREER OPPORTUNITIES */}
      {previewJobs.length > 0 && (
        <section className="py-16 lg:py-24 px-6 lg:px-14 bg-white border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block">
                  Featured Openings
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                  Current Career Opportunities.
                </h2>
              </div>
              <button
                onClick={() => onNavigate('jobs')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-xs self-start sm:self-auto"
              >
                <span>View All Roles</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previewJobs.map((job) => (
                <div
                  key={job.id}
                  className="border border-slate-200 bg-white rounded-2xl p-6 shadow-sm hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-500 truncate">
                            {job.company}
                          </p>
                          <p className="text-[11px] text-slate-400 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span>{job.location}</span>
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 rounded-full shrink-0">
                        {job.workplaceType}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {job.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 text-slate-700 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      {job.employmentType}
                    </span>

                    <div className="flex items-center gap-2">
                      {onOpenJobDetails && (
                        <button
                          onClick={() => onOpenJobDetails(job.id)}
                          className="px-3.5 py-1.5 border border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-xs font-bold text-slate-800 rounded-lg transition-all"
                        >
                          View Details
                        </button>
                      )}
                      {onOpenApplyModal && (
                        <button
                          onClick={() => onOpenApplyModal(job)}
                          className="px-4 py-1.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1 shadow-xs"
                        >
                          <span>Apply</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. BOTTOM CTA BANNER */}
      <section className="bg-slate-950 text-white py-16 px-6 lg:px-14">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-blue-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Global Executive Placement</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Ready to take the next step in your career?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Browse verified opportunities across our international practices or connect with our partner advisory team to discuss upcoming executive mandates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              onClick={() => onNavigate('jobs')}
              className="px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-lg"
            >
              <span>Explore All Jobs</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('hire-talent')}
              className="px-7 py-3.5 border border-slate-700 hover:border-slate-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors bg-slate-900"
            >
              <span>Partner With Us</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
