import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  Mail,
  Phone,
  Calendar,
  FileText,
  ShieldCheck,
  Hash,
} from 'lucide-react';

export interface OfferCompany {
  _id?: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferRecord {
  _id: string;
  reference: string;
  status: 'Approved' | 'Sent' | 'Draft' | string;
  company?: OfferCompany;
  file?: OfferFile;
  notes?: string;
  createdAt: string;
}

interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferRecord;
  errors?: unknown[];
}

interface OfferVerificationProps {
  companyId?: string;
  compact?: boolean;
}

const DEFAULT_COMPANY_ID = '6b13ea9178a4e1427d94bdf7';
const API_BASE_URL = 'https://offer-letter-app.onrender.com';

const STATUS_STYLES: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Approved: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
  },
  Sent: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    border: 'border-indigo-200',
    dot: 'bg-indigo-500',
  },
  Draft: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
  },
};

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return 'N/A';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'N/A';
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getDocumentKind(file?: OfferFile): 'pdf' | 'image' | 'unknown' {
  if (!file?.url) return 'unknown';
  const fmt = (file.format || '').toLowerCase().trim();
  const cleanPath = file.url.split('?')[0].split('#')[0].toLowerCase();

  if (fmt === 'pdf' || cleanPath.endsWith('.pdf')) {
    return 'pdf';
  }
  if (
    ['png', 'jpg', 'jpeg', 'webp'].includes(fmt) ||
    /\.(png|jpg|jpeg|webp)$/i.test(cleanPath)
  ) {
    return 'image';
  }
  return 'unknown';
}

export const OfferVerification: React.FC<OfferVerificationProps> = ({
  companyId = DEFAULT_COMPANY_ID,
  compact = false,
}) => {
  const [referenceInput, setReferenceInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferRecord | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = e.target.value.toUpperCase().replace(/\s+/g, '');
    setReferenceInput(normalized);
    if (error) setError(null);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedRef = referenceInput.trim().toUpperCase();
    setReferenceInput(cleanedRef);

    if (!cleanedRef) {
      setError('Please enter your Offer Letter Reference Number to verify.');
      setOffer(null);
      return;
    }

    setLoading(true);
    setError(null);
    setOffer(null);

    try {
      const endpoint = `${API_BASE_URL}/api/v1/public/offers?companyId=${encodeURIComponent(
        companyId
      )}&reference=${encodeURIComponent(cleanedRef)}`;

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });

      let payload: OfferApiResponse | null = null;
      try {
        payload = (await response.json()) as OfferApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success || !payload?.data) {
        setError(
          payload?.message ||
            'Offer not found. Please verify your reference number and try again.'
        );
        return;
      }

      setOffer(payload.data);
    } catch {
      setError(
        'Unable to reach the verification service right now. Please try again in a moment.'
      );
    } finally {
      setLoading(false);
    }
  };

  const statusStyle = offer
    ? STATUS_STYLES[offer.status] || {
        bg: 'bg-slate-100',
        text: 'text-slate-700',
        border: 'border-slate-200',
        dot: 'bg-slate-500',
      }
    : null;

  const docKind = getDocumentKind(offer?.file);

  return (
    <div className={`w-full ${compact ? '' : 'max-w-4xl mx-auto'}`}>
      {/* Search & Lookup Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-10 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/70 text-indigo-700 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Official Document Verification</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Offer Letter Verification &amp; Document Lookup
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Enter your official Offer Letter Reference Number below to authenticate your record and view your verified offer document.
          </p>
        </div>

        {/* Centered Search Bar */}
        <form onSubmit={handleVerify} className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-2xl focus-within:bg-white focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-600/10 transition-all">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={referenceInput}
                onChange={handleInputChange}
                placeholder="Enter Offer Letter Reference Number"
                aria-label="Offer Letter Reference Number"
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent pl-10 pr-4 py-2.5 text-sm font-mono font-semibold uppercase tracking-wider text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-slate-900 hover:bg-indigo-600 disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 shrink-0 active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="max-w-2xl mx-auto p-6 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-center gap-3 text-sm font-medium text-slate-600">
            <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
            <span>Authenticating reference record with official registry...</span>
          </div>
        )}

        {/* Error Alert Banner */}
        {!loading && error && (
          <div
            role="alert"
            className="max-w-2xl mx-auto p-4 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 flex items-start gap-3 shadow-2xs"
          >
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-rose-900">Verification Unsuccessful</p>
              <p className="text-xs text-rose-700 leading-relaxed">{error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Verified Result Card */}
      {!loading && offer && statusStyle && (
        <div className="mt-6 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Card Header: Verified Badge, Reference, Status Pill, Issue Date */}
          <div className="p-6 sm:p-8 border-b border-slate-200 bg-gradient-to-r from-slate-50 via-white to-indigo-50/40">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Verified Official Record</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-slate-400" />
                    <span className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      {offer.reference}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                    {offer.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs self-start md:self-auto">
                <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block leading-none">
                    Issue Date
                  </span>
                  <span className="text-xs font-bold text-slate-900 mt-1 block">
                    {formatIssueDate(offer.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Company Details & Record Metadata */}
          <div className="p-6 sm:p-8 border-b border-slate-200 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Issuing Organization</span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {offer.company?.name || 'Verified Employer'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Mail className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Contact Email</span>
                </div>
                <p className="text-sm font-semibold text-slate-800 break-all">
                  {offer.company?.email || 'Not listed'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <Phone className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Contact Phone</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  {offer.company?.phone || 'Not listed'}
                </p>
              </div>
            </div>

            {offer.notes && (
              <div className="mt-4 px-4 py-3 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center gap-2.5 text-xs text-slate-700">
                <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>
                  <strong className="font-semibold text-slate-900">Record Note:</strong> {offer.notes}
                </span>
              </div>
            )}
          </div>

          {/* Embedded Document Viewer (No PDF filename, No download button) */}
          <div className="p-6 sm:p-8 bg-slate-50/60 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Official Document Preview
                </h3>
              </div>
            </div>

            {offer.file?.url ? (
              docKind === 'pdf' ? (
                <iframe
                  src={offer.file.url}
                  title="Official Offer Letter Document"
                  className="w-full h-[600px] rounded-xl border border-slate-200 bg-white shadow-xs"
                />
              ) : docKind === 'image' ? (
                <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-center">
                  <img
                    src={offer.file.url}
                    alt="Offer Document"
                    className="max-h-[600px] object-contain mx-auto rounded-xl shadow"
                  />
                </div>
              ) : (
                <div className="p-8 bg-white border border-dashed border-slate-300 rounded-xl text-center space-y-2">
                  <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-800">
                    Document verified, but inline preview is not available for this format.
                  </p>
                </div>
              )
            ) : (
              <div className="p-8 bg-white border border-dashed border-slate-300 rounded-xl text-center space-y-2">
                <FileText className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-800">
                  No document attachment is linked to this verified record.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
