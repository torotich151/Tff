import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react";
import { useApp } from "../context/AppContext";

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

export function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1300));
    setLoading(false);
    login();
    navigate("/", { replace: true });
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
      <div className="absolute w-72 h-72 rounded-full bg-pink-600/10 blur-3xl -top-20 -right-20 pointer-events-none" />
      <div className="absolute w-56 h-56 rounded-full bg-orange-500/10 blur-3xl bottom-20 -left-16 pointer-events-none" />

      <div className="px-5 pt-5">
        <Link to="/welcome" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 pb-10">
        <div className="w-full max-w-sm">
          <AppLogo />

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
            <h2 className="text-white text-xl font-bold mb-1">Welcome back 👋</h2>
            <p className="text-white/40 text-sm mb-6">Sign in to your account</p>

            {error && (
              <div className="mb-4 bg-red-500/20 border border-red-500/30 text-red-300 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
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
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 focus:border-transparent transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">Password</label>
                  <Link to="/forgot-password" className="text-xs font-semibold text-[#E91E63] hover:text-pink-300 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 17, height: 17 }} />
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-11 pr-12 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 focus:border-transparent transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                    {showPw ? <EyeOff style={{ width: 17, height: 17 }} /> : <Eye style={{ width: 17, height: 17 }} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !email || !password}
                className="w-full py-4 rounded-xl font-bold text-sm text-white disabled:opacity-40 active:scale-[0.98] transition-all mt-2"
                style={{
                  background: "linear-gradient(135deg,#E91E63,#FF5722)",
                  boxShadow: loading || !email || !password ? "none" : "0 6px 24px rgba(233,30,99,0.4)",
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </span>
                ) : "Sign In"}
              </button>
            </form>
          </div>

          <p className="text-center text-white/40 text-sm mt-6">
            New to ChatMe?{" "}
            <Link to="/signup" className="text-[#E91E63] font-semibold hover:text-pink-300 transition-colors">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
