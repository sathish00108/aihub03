import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Lock,
  LogOut,
  Copy,
  Check,
  AlertTriangle,
  Loader2,
  UserCheck,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';

interface ModalWrapperProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({
  title,
  onClose,
  children,
  maxWidth = 'max-w-lg',
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className={`neo-card-lg bg-[#FFFDF9] w-full ${maxWidth} my-auto overflow-hidden`}>
        <div className="bg-[#FACC15] border-b-[3px] border-black px-5 py-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-extrabold text-black">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-9 w-9 bg-white border-2 border-black flex items-center justify-center hover:bg-[#E11D48] hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

interface AdminAuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ onClose, onSuccess }) => {
  const {
    user,
    isAuthorizedAdmin,
    adminRole,
    adminProfile,
    authLoading,
    authError,
    signInWithGoogle,
    signOutAdmin,
    clearAuthError,
  } = useAdminAuth();
  const [copiedUid, setCopiedUid] = useState(false);

  const handleGoogleSignIn = async () => {
    clearAuthError();
    const res = await signInWithGoogle();
    if (res.authorized) {
      onSuccess();
    }
  };

  const handleCopyUid = async (uid: string) => {
    try {
      await navigator.clipboard.writeText(uid);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = uid;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedUid(true);
    window.setTimeout(() => setCopiedUid(false), 1800);
  };

  return (
    <ModalWrapper title="Owner Admin Authentication" onClose={onClose} maxWidth="max-w-md">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
          <span className="bg-[#34D399] border-2 border-black px-2 py-0.5 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Firebase Auth
          </span>
          <span className="bg-white border-2 border-black px-2 py-0.5">
            Role-Based Access Control
          </span>
        </div>

        {/* Case 1: Already Verified Admin */}
        {isAuthorizedAdmin && user ? (
          <div className="space-y-4">
            <div className="bg-[#DCFCE7] border-2 border-black p-4 flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={adminProfile?.displayName || 'Admin'}
                  className="h-11 w-11 border-2 border-black object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-11 w-11 bg-[#FACC15] border-2 border-black flex items-center justify-center font-display font-extrabold text-lg shrink-0">
                  {(adminProfile?.displayName || user.email || 'A').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-sm text-black truncate">
                    {adminProfile?.displayName || user.displayName || 'Verified Admin'}
                  </span>
                  <span className="bg-black text-white px-1.5 py-0.5 text-[10px] font-extrabold uppercase">
                    {adminRole === 'owner' ? 'OWNER' : 'CO-ADMIN'}
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-neutral-700 truncate">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                disabled={authLoading}
                className="neo-btn-sm bg-white px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
              <button
                type="button"
                onClick={onSuccess}
                className="neo-btn-sm bg-[#E11D48] text-white px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Open Admin Dashboard</span>
              </button>
            </div>
          </div>
        ) : user && !isAuthorizedAdmin ? (
          /* Case 2: Signed into Google, but NOT authorized in Owner / Co-Admin RBAC */
          <div className="space-y-4">
            <div className="bg-[#FFE4E6] border-2 border-black p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-black">
                <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0" />
                <span>Access Restricted — Account Not Authorized</span>
              </div>
              <p className="text-xs font-medium text-neutral-900 leading-relaxed">
                Signed in as <strong>{user.email}</strong>, which does not have Owner or Co-Admin
                permissions on AI Hub.
              </p>
            </div>

            <div className="bg-white border-2 border-black p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-black">
                Need Co-Admin access? Share your Firebase User ID with the Platform Owner:
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-[#FFFDF9] border border-black px-2.5 py-1.5 text-[11px] font-mono font-bold truncate">
                  {user.uid}
                </code>
                <button
                  type="button"
                  onClick={() => void handleCopyUid(user.uid)}
                  className={`px-2.5 py-1.5 border-2 border-black text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                    copiedUid ? 'bg-[#34D399] text-black' : 'bg-white hover:bg-[#FACC15]'
                  }`}
                >
                  {copiedUid ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUid ? 'Copied' : 'Copy UID'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                disabled={authLoading}
                className="neo-btn-sm bg-white px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>

              <button
                type="button"
                onClick={() => void handleGoogleSignIn()}
                disabled={authLoading}
                className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {authLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5" />
                )}
                <span>Switch Google Account</span>
              </button>
            </div>
          </div>
        ) : (
          /* Case 3: Unauthenticated — Sign in with Google */
          <div className="space-y-4">
            <div className="flex items-start gap-3 bg-white border-2 border-black p-3.5">
              <Lock className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
                Public learners never need an account on AI Hub. Sign in with your verified{' '}
                <strong>Google Owner or Co-Admin account</strong> to manage courses, AI tools,
                YouTube sessions, live Zoom details, sponsors, and security logs.
              </div>
            </div>

            <ul className="space-y-1.5 text-xs font-bold text-neutral-800 bg-white border-2 border-black p-3.5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Verified Google OAuth via Firebase Authentication</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Server-enforced Owner &amp; Co-Admin RBAC security rules</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Automatic immutable audit log for every admin session</span>
              </li>
            </ul>

            {authError && (
              <div className="bg-[#FFE4E6] border-2 border-black p-3 text-xs font-extrabold text-black flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              disabled={authLoading}
              className="neo-btn w-full bg-white hover:bg-[#FEF9C3] text-black py-3 px-5 text-sm font-extrabold inline-flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#E11D48]" />
                  <span>Verifying Admin Identity...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76z"
                    />
                  </svg>
                  <span>Sign in with Google</span>
                </>
              )}
            </button>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-extrabold underline text-neutral-700 hover:text-black cursor-pointer"
              >
                Return to Public AI Hub
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalWrapper>
  );
};

interface InquiryModalProps {
  kind: 'partner' | 'custom_setup';
  onClose: () => void;
  onSubmitInquiry: (data: {
    kind: 'partner' | 'custom_setup';
    name: string;
    contact: string;
    orgOrRole: string;
    notes: string;
  }) => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ kind, onClose, onSubmitInquiry }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [orgOrRole, setOrgOrRole] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isPartner = kind === 'partner';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    onSubmitInquiry({
      kind,
      name: name.trim(),
      contact: contact.trim(),
      orgOrRole: orgOrRole.trim() || (isPartner ? 'Brand / Institute' : 'Individual'),
      notes: notes.trim(),
    });
    setSubmitted(true);
  };

  return (
    <ModalWrapper
      title={isPartner ? 'Partner With AI Hub' : 'Request 1-on-1 Custom AI Setup'}
      onClose={onClose}
    >
      {submitted ? (
        <div className="space-y-4 text-center py-4">
          <div className="h-14 w-14 mx-auto bg-[#34D399] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-black" />
          </div>
          <h3 className="font-display text-2xl font-extrabold">Request Saved!</h3>
          <p className="text-sm font-medium text-neutral-800">
            Thank you, <strong>{name}</strong>. Your inquiry is logged in the AI Hub Owner Dashboard
            and we will reach out via <strong>{contact}</strong> within 24 hours.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="neo-btn-sm bg-black text-white px-6 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            Back to AI Hub
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
            {isPartner
              ? 'Reach Tamil Nadu & Pan-India students, working professionals, and small business owners through Sponsored Spotlight Cards, Pinned Hiring/Workshop slots, or co-hosted free webinars.'
              : 'Get a personalized 1-on-1 walkthrough to automate your shop marketing, office Excel reporting, or career portfolio using free & low-cost AI workflows.'}
          </p>

          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold">Your Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="neo-input w-full px-3 py-2 text-sm font-semibold"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold">WhatsApp / Email *</label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98xxx xxxxx or email"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold">
                {isPartner ? 'Company / Academy Name' : 'Your Role / Business Type'}
              </label>
              <input
                type="text"
                value={orgOrRole}
                onChange={(e) => setOrgOrRole(e.target.value)}
                placeholder={isPartner ? 'e.g., Chennai Tech Academy' : 'e.g., Boutique Owner / Fresher'}
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold">
              {isPartner ? 'Collaboration Goal' : 'What workflow do you want help setting up?'}
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isPartner
                  ? 'Sponsored Spotlight Card, Pinned Hiring Listing, or Joint Zoom Workshop...'
                  : 'Tell us your daily task bottleneck or business goal...'
              }
              className="neo-input w-full px-3 py-2 text-sm font-semibold resize-y"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="neo-btn-sm bg-white px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="neo-btn-sm bg-[#E11D48] text-white px-5 py-2 text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              {isPartner ? 'Send Partnership Inquiry' : 'Submit Setup Request'}
            </button>
          </div>
        </form>
      )}
    </ModalWrapper>
  );
};

export const ParentsGuideModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <ModalWrapper
      title="Parents & Family AI Awareness Guide"
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5 text-sm font-medium text-neutral-900">
        <div className="bg-[#DCFCE7] border-2 border-black p-4 flex items-start gap-3">
          <HeartHandshake className="w-6 h-6 shrink-0 mt-0.5 text-black" />
          <p className="leading-relaxed font-semibold">
            A simple, jargon-free 2-minute guide you can share with parents and family elders so
            they understand AI careers without panic—and stay safe from online AI scams.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white border-2 border-black p-4 space-y-2">
            <h3 className="font-display text-base font-extrabold text-black">
              1. Is AI Going to Take Away All Jobs?
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              No. Just like computers and Excel replaced paper ledgers in the 1990s and created
              millions of office jobs, AI is a new calculator for words, data, and design. Students
              who learn free AI tools early become more employable, not less.
            </p>
          </div>

          <div className="bg-white border-2 border-black p-4 space-y-2">
            <h3 className="font-display text-base font-extrabold text-black">
              2. Do We Need Expensive ₹50,000 AI Courses?
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong>Absolutely not.</strong> Companies that built AI—OpenAI, Google, Anthropic,
              Microsoft, and IBM—offer 100% free official courses right here on AI Hub. Never take
              loans for hyped “guaranteed AI job” ads.
            </p>
          </div>

          <div className="bg-[#FFE4E6] border-2 border-black p-4 space-y-2">
            <h3 className="font-display text-base font-extrabold text-black">
              3. Family Safety Rule: AI Voice &amp; Video Scams
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              Scammers can now clone a relative’s voice or face on video calls to ask for urgent
              UPI transfers. <strong>Golden Rule:</strong> Always hang up and call your family
              member back on their saved phone number before sending ₹1.
            </p>
          </div>

          <div className="bg-[#FEF9C3] border-2 border-black p-4 space-y-2">
            <h3 className="font-display text-base font-extrabold text-black">
              4. Never Share OTP, Aadhaar or Bank Info
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              Teach elders and kids never to paste Aadhaar numbers, PAN cards, passwords, or bank
              statements into any public AI chatbot. Keep personal documents strictly private.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="neo-btn-sm bg-black text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            Got It — Close Guide
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};
