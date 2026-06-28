import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, ArrowLeft, CheckCircle, RefreshCw } from "lucide-react";

type Step = "form" | "sent";

export function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resentCount, setResentCount] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setStep("sent");
  };

  const handleResend = async () => {
    setResending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setResending(false);
    setResentCount((n) => n + 1);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg,#0f0c29 0%,#302b63 50%,#24243e 100%)",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E91E63] via-[#FF5722] to-[#FFC107]" />
      <div className="absolute w-72 h-72 rounded-full bg-violet-500/10 blur-3xl -top-20 -left-20 pointer-events-none" />

      <div className="px-5 pt-5">
        <button
          onClick={() => step === "sent" ? setStep("form") : navigate("/login")}
          className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center"
              style={{ boxShadow: "0 8px 28px rgba(233,30,99,0.45)" }}
            >
              <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <circle cx="8.5" cy="10" r="0.7" fill="white" stroke="none" />
                <circle cx="12" cy="10" r="0.7" fill="white" stroke="none" />
                <circle cx="15.5" cy="10" r="0.7" fill="white" stroke="none" />
              </svg>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
            {step === "form" ? (
              <>
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 border border-white/20 mx-auto mb-5">
                  <Mail className="w-7 h-7 text-[#E91E63]" />
                </div>
                <h2 className="text-white text-xl font-bold text-center mb-1">Forgot password?</h2>
                <p className="text-white/40 text-sm text-center mb-6 leading-relaxed">
                  No worries! Enter your email and we'll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-white/50 text-xs font-medium uppercase tracking-wide mb-1.5 block">Email address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 17, height: 17 }} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !email}
                    className="w-full py-4 rounded-xl font-bold text-sm text-white disabled:opacity-40 active:scale-[0.98] transition-all"
                    style={{
                      background: "linear-gradient(135deg,#E91E63,#FF5722)",
                      boxShadow: !loading && email ? "0 6px 24px rgba(233,30,99,0.4)" : "none",
                    }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending reset link…
                      </span>
                    ) : "Send Reset Link"}
                  </button>
                </form>
              </>
            ) : (
              <>
                {/* Success state */}
                <div className="flex items-center justify-center mb-5">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                </div>
                <h2 className="text-white text-xl font-bold text-center mb-2">Check your inbox!</h2>
                <p className="text-white/40 text-sm text-center mb-1 leading-relaxed">
                  We sent a password reset link to
                </p>
                <p className="text-white font-semibold text-sm text-center mb-6 truncate">{email}</p>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5 space-y-2">
                  <p className="text-white/60 text-xs text-center">The link will expire in <strong className="text-white/80">30 minutes</strong></p>
                  <p className="text-white/40 text-xs text-center">Check your spam folder if you don't see it</p>
                </div>

                <button
                  onClick={handleResend}
                  disabled={resending}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm text-white/70 border border-white/20 hover:bg-white/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                >
                  {resending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Resending…
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      Resend email {resentCount > 0 && `(${resentCount})`}
                    </>
                  )}
                </button>

                <div className="mt-4 text-center">
                  <Link
                    to="/login"
                    className="text-[#E91E63] font-semibold text-sm hover:text-pink-300 transition-colors"
                  >
                    ← Back to Sign In
                  </Link>
                </div>
              </>
            )}
          </div>

          {step === "form" && (
            <p className="text-center text-white/40 text-sm mt-6">
              Remember your password?{" "}
              <Link to="/login" className="text-[#E91E63] font-semibold hover:text-pink-300 transition-colors">
                Sign in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
