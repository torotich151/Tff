import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, Mail, Lock, ArrowLeft, CheckCircle, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

type Step = "form" | "otp";

const AppLogo = () => (
  <div className="flex flex-col items-center mb-8">
    <div
      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center mb-3"
      style={{ boxShadow: "0 8px 28px rgba(233,30,99,0.45)" }}
    >
      <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <circle cx="8.5" cy="10" r="0.7" fill="white" stroke="none" />
        <circle cx="12" cy="10" r="0.7" fill="white" stroke="none" />
        <circle cx="15.5" cy="10" r="0.7" fill="white" stroke="none" />
      </svg>
    </div>
    <h1 className="text-3xl font-black bg-gradient-to-r from-[#E91E63] to-[#FF5722] bg-clip-text text-transparent">ChatMe</h1>
  </div>
);

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ chars", ok: password.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(password) },
    { label: "Number", ok: /\d/.test(password) },
    { label: "Symbol", ok: /[^a-zA-Z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.ok).length;
  const color = score <= 1 ? "bg-red-500" : score === 2 ? "bg-orange-400" : score === 3 ? "bg-yellow-400" : "bg-green-400";
  const label = score <= 1 ? "Weak" : score === 2 ? "Fair" : score === 3 ? "Good" : "Strong";
  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`flex-1 h-1 rounded-full transition-all duration-300 ${i <= score ? color : "bg-white/15"}`} />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium ${score <= 1 ? "text-red-400" : score === 2 ? "text-orange-400" : score === 3 ? "text-yellow-400" : "text-green-400"}`}>{label}</span>
        <div className="flex gap-2">
          {checks.map(({ label, ok }) => (
            <span key={label} className={`text-xs transition-colors ${ok ? "text-green-400" : "text-white/20"}`}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Signup() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1300));
    setLoading(false);
    setStep("otp");
  };

  const handleOtpChange = (val: string, idx: number) => {
    const next = [...otp];
    next[idx] = val.replace(/\D/g, "").slice(-1);
    setOtp(next);
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6).split("");
    const next = [...otp];
    digits.forEach((d, i) => { next[i] = d; });
    setOtp(next);
    otpRefs.current[Math.min(digits.length, 5)]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1100));
    setLoading(false);
    login();
    navigate("/profile-setup", { replace: true });
  };

  const handleResend = async () => {
    setResent(false);
    await new Promise((r) => setTimeout(r, 800));
    setResent(true);
    setTimeout(() => setResent(false), 4000);
  };

  const otpFilled = otp.every((d) => d !== "");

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
      <div className="absolute w-72 h-72 rounded-full bg-violet-600/10 blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-56 h-56 rounded-full bg-pink-500/10 blur-3xl bottom-20 -right-16 pointer-events-none" />

      <div className="px-5 pt-5">
        {step === "otp" ? (
          <button onClick={() => setStep("form")} className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>
        ) : (
          <Link to="/welcome" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </Link>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm">
          <AppLogo />

          {step === "form" && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <h2 className="text-white text-xl font-bold mb-1">Create your account ✨</h2>
              <p className="text-white/40 text-sm mb-6">Join the ChatMe community</p>

              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 17, height: 17 }} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 17, height: 17 }} />
                    <input
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      autoComplete="new-password"
                      className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-11 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                      required
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                      {showPw ? <EyeOff style={{ width: 17, height: 17 }} /> : <Eye style={{ width: 17, height: 17 }} />}
                    </button>
                  </div>
                  <PasswordStrength password={password} />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <div
                    onClick={() => setAgreed(!agreed)}
                    className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${agreed ? "bg-[#E91E63] border-[#E91E63]" : "border-white/30 bg-white/5"}`}
                  >
                    {agreed && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <span className="text-white/40 text-xs leading-relaxed">
                    I have read and agree to the{" "}
                    <Link to="/terms" className="text-white/80 underline underline-offset-2 hover:text-[#E91E63] transition-colors font-medium">Terms of Service</Link>
                    {" "}and{" "}
                    <Link to="/privacy-policy" className="text-white/80 underline underline-offset-2 hover:text-[#E91E63] transition-colors font-medium">Privacy Policy</Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading || !email || !password || !agreed}
                  className="w-full py-4 rounded-xl font-bold text-sm text-white disabled:opacity-40 active:scale-[0.98] transition-all"
                  style={{
                    background: "linear-gradient(135deg,#E91E63,#FF5722)",
                    boxShadow: !loading && email && password && agreed ? "0 6px 24px rgba(233,30,99,0.4)" : "none",
                  }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending verification code…
                    </span>
                  ) : "Continue →"}
                </button>
              </form>
            </div>
          )}

          {step === "otp" && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E91E63]/30 to-[#FF5722]/30 border border-white/20 mx-auto mb-5">
                <ShieldCheck className="w-7 h-7 text-[#E91E63]" />
              </div>
              <h2 className="text-white text-xl font-bold text-center mb-1">Check your email</h2>
              <p className="text-white/40 text-sm text-center mb-1">We sent a 6-digit code to</p>
              <p className="text-white font-semibold text-sm text-center mb-6 truncate">{email}</p>

              <form onSubmit={handleVerify}>
                <div className="flex gap-2 justify-center mb-6" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => { otpRefs.current[i] = el; }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target.value, i)}
                      onKeyDown={(e) => handleOtpKeyDown(e, i)}
                      className={`w-11 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all ${
                        digit ? "border-[#E91E63] text-white" : "border-white/20 text-white"
                      } focus:border-[#E91E63] focus:scale-105`}
                      style={{ background: digit ? "rgba(233,30,99,0.15)" : "rgba(255,255,255,0.06)", height: 52 }}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!otpFilled || loading}
                  className="w-full py-4 rounded-xl font-bold text-sm text-white disabled:opacity-40 active:scale-[0.98] transition-all"
                  style={{
                    background: "linear-gradient(135deg,#E91E63,#FF5722)",
                    boxShadow: otpFilled && !loading ? "0 6px 24px rgba(233,30,99,0.4)" : "none",
                  }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Verifying…
                    </span>
                  ) : "Verify & Continue"}
                </button>
              </form>

              <div className="text-center mt-4">
                {resent ? (
                  <span className="text-green-400 text-sm font-medium flex items-center justify-center gap-1">
                    <CheckCircle className="w-4 h-4" /> Code resent!
                  </span>
                ) : (
                  <p className="text-white/40 text-sm">
                    Didn't receive it?{" "}
                    <button onClick={handleResend} className="text-[#E91E63] font-semibold hover:text-pink-300 transition-colors">
                      Resend code
                    </button>
                  </p>
                )}
              </div>
            </div>
          )}

          {step === "form" && (
            <p className="text-center text-white/40 text-sm mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-[#E91E63] font-semibold hover:text-pink-300 transition-colors">Sign in</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
