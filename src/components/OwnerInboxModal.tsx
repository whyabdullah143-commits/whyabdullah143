import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type User } from 'firebase/auth';
import { Loader2, Lock, LogOut, RefreshCw, Trash2, X } from 'lucide-react';
import { OWNER_EMAILS } from '../data/portfolioData';
import {
  deleteOwnerInquiry,
  fetchOwnerInquiries,
  signInOwnerWithGoogle,
  signOutOwner,
  subscribeAuth,
  updateInquiryStatus,
} from '../lib/firebase';
import type { InquiryStatus, StoredInquiry } from '../types/portfolio';
import { LiquidButton } from './LiquidButton';

interface OwnerInboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function OwnerInboxModal({ open, onClose }: OwnerInboxModalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeAuth((u) => setUser(u));
  }, []);

  const isAuthorizedOwner = Boolean(
    user?.email &&
      user.emailVerified &&
      (OWNER_EMAILS as readonly string[]).includes(user.email),
  );

  const load = async () => {
    if (!isAuthorizedOwner) return;
    setLoading(true);
    setError(null);
    try {
      const list = await fetchOwnerInquiries();
      setInquiries(list);
    } catch {
      setError('Could not load inquiries. Confirm you are signed in with the owner account.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && isAuthorizedOwner) {
      void load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, isAuthorizedOwner]);

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInOwnerWithGoogle();
    } catch {
      setError('Sign-in was cancelled or blocked.');
    }
  };

  const handleStatus = async (id: string, nextStatus: InquiryStatus) => {
    try {
      await updateInquiryStatus(id, nextStatus);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)),
      );
    } catch {
      setError('Failed to update inquiry status.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteOwnerInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError('Failed to delete inquiry.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Owner Inquiry Inbox"
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-[#080C14]/94 p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[86vh] flex flex-col rounded-3xl bg-[#0d1626] border border-[#C4D0E3]/20 shadow-[0_32px_90px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#C4D0E3]/12 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-[#00D9C5]" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                    Owner Inquiry Inbox
                  </h3>
                  <p className="text-xs text-[#C4D0E3]/65">
                    Protected Firestore submissions
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {user && (
                  <button
                    type="button"
                    onClick={() => void signOutOwner()}
                    className="inline-flex items-center gap-1.5 text-xs text-[#C4D0E3]/80 hover:text-[#F5F7FA] px-3 py-1.5 rounded-full border border-[#C4D0E3]/18"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inbox"
                  className="w-9 h-9 rounded-full border border-[#C4D0E3]/20 flex items-center justify-center text-[#F5F7FA] hover:border-[#00D9C5]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {!user ? (
                <div className="py-10 flex flex-col items-center text-center">
                  <p className="text-sm text-[#C4D0E3]/82 max-w-md">
                    Sign in with the verified owner Google account to review project inquiries saved
                    from the contact form.
                  </p>
                  <LiquidButton variant="primary" onClick={handleSignIn} className="mt-6">
                    <span>Sign in with Google</span>
                  </LiquidButton>
                </div>
              ) : !isAuthorizedOwner ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-medium text-rose-400">Access Restricted</p>
                  <p className="text-xs text-[#C4D0E3]/75">
                    Signed in as {user.email}. Only the verified site owner may read client
                    inquiries.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C4D0E3]/70">
                      {inquiries.length} stored {inquiries.length === 1 ? 'inquiry' : 'inquiries'}
                    </span>
                    <button
                      type="button"
                      onClick={() => void load()}
                      className="inline-flex items-center gap-1.5 text-xs text-[#00D9C5] hover:text-[#F5F7FA]"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {error && <p className="text-xs text-rose-400">{error}</p>}

                  {loading ? (
                    <div className="py-12 flex justify-center">
                      <Loader2 className="w-6 h-6 text-[#00D9C5] animate-spin" />
                    </div>
                  ) : inquiries.length === 0 ? (
                    <div className="py-12 text-center text-sm text-[#C4D0E3]/65">
                      No inquiries have been submitted yet.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="rounded-2xl bg-[#080C14] border border-[#C4D0E3]/14 p-5 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="font-display text-base font-semibold text-[#F5F7FA]">
                                {inq.fullName}
                                {inq.companyName ? ` · ${inq.companyName}` : ''}
                              </p>
                              <p className="text-xs text-[#C4D0E3]/72">
                                {inq.email} · {inq.service} · {inq.budget}
                              </p>
                            </div>
                            <span className="font-mono-tabular text-[11px] text-[#C4D0E3]/55">
                              {inq.createdAtLabel}
                            </span>
                          </div>

                          <p className="text-sm text-[#C4D0E3]/85 leading-relaxed whitespace-pre-wrap">
                            {inq.details}
                          </p>

                          <div className="pt-3 border-t border-[#C4D0E3]/10 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              {(['new', 'reviewed', 'replied'] as InquiryStatus[]).map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => void handleStatus(inq.id, st)}
                                  className={`px-3 py-1 rounded-full text-[11px] font-medium capitalize transition-colors ${
                                    inq.status === st
                                      ? 'bg-[#00D9C5] text-[#080C14]'
                                      : 'border border-[#C4D0E3]/18 text-[#C4D0E3]/75 hover:text-[#F5F7FA]'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => void handleDelete(inq.id)}
                              aria-label={`Delete inquiry from ${inq.fullName}`}
                              className="inline-flex items-center gap-1 text-xs text-rose-400/85 hover:text-rose-300"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
