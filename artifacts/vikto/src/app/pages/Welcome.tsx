import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { MessageCircle, Heart, Users, Zap, Camera, Globe } from "lucide-react";

const FEATURES = [
  { icon: MessageCircle, label: "Real-time Chat", color: "from-pink-500 to-rose-500" },
  { icon: Heart, label: "Share Moments", color: "from-orange-500 to-amber-500" },
  { icon: Users, label: "Grow Community", color: "from-violet-500 to-purple-500" },
];

const FLOATING = [
  { size: 180, x: -30, y: 60, delay: "0s", color: "bg-pink-400/20" },
  { size: 120, x: "75%", y: 20, delay: "1.5s", color: "bg-orange-400/20" },
  { size: 80, x: "60%", y: "55%", delay: "0.8s", color: "bg-yellow-400/20" },
  { size: 60, x: "15%", y: "65%", delay: "2s", color: "bg-pink-300/20" },
];

export function Welcome() {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    let t = 0;
    const animate = () => {
      t += 0.005;
      if (blobRef.current) {
        const scale = 1 + Math.sin(t) * 0.04;
        blobRef.current.style.transform = `scale(${scale}) rotate(${Math.sin(t * 0.7) * 8}deg)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col" style={{ background: "linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)" }}>
      {/* Floating blobs */}
      {FLOATING.map((b, i) => (
        <div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.color}`}
          style={{ width: b.size, height: b.size, left: b.x, top: b.y, animationDelay: b.delay }}
        />
      ))}

      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E91E63] via-[#FF5722] to-[#FFC107]" />

      <div className="relative z-10 flex flex-col flex-1 items-center justify-between px-6 py-10 max-w-md mx-auto w-full"
        style={{ paddingTop: "max(40px, env(safe-area-inset-top))", paddingBottom: "max(32px, env(safe-area-inset-bottom))" }}
      >
        {/* Hero section */}
        <div className="flex flex-col items-center flex-1 justify-center pt-4">
          {/* Logo / icon */}
          <div className="relative mb-6">
            <div
              ref={blobRef}
              className="w-28 h-28 rounded-[2rem] bg-gradient-to-br from-[#E91E63] via-[#FF5722] to-[#FFC107] shadow-2xl flex items-center justify-center"
              style={{ boxShadow: "0 0 60px rgba(233, 30, 99, 0.5), 0 0 120px rgba(255, 87, 34, 0.3)" }}
            >
              <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <circle cx="8.5" cy="10" r="0.8" fill="white" stroke="none" />
                <circle cx="12" cy="10" r="0.8" fill="white" stroke="none" />
                <circle cx="15.5" cy="10" r="0.8" fill="white" stroke="none" />
              </svg>
            </div>
            {/* Ping animation ring */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#E91E63] to-[#FF5722] opacity-30 animate-ping" style={{ animationDuration: "2.5s" }} />
          </div>

          {/* Brand name */}
          <h1 className="text-5xl font-black text-white mb-1 tracking-tight">
            Chat<span className="bg-gradient-to-r from-[#E91E63] to-[#FF5722] bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-white/50 text-sm font-medium tracking-widest uppercase mb-8">Your world, connected</p>

          {/* Illustration mockup */}
          <div className="w-full max-w-xs mb-8 relative">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 shadow-2xl">
              {/* Mock posts */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center text-white font-bold text-sm">A</div>
                <div>
                  <div className="text-white text-sm font-semibold">armenam_</div>
                  <div className="text-white/50 text-xs">Yerevan, Armenia · 2h</div>
                </div>
                <div className="ml-auto">
                  <div className="flex items-center gap-1 text-pink-400">
                    <Heart className="w-4 h-4 fill-current" />
                    <span className="text-xs font-bold">2.4k</span>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-pink-500/30 to-orange-500/30 h-24 flex items-center justify-center mb-3 overflow-hidden">
                <Camera className="w-8 h-8 text-white/40" />
              </div>
              <p className="text-white/80 text-xs mb-3">Enjoying life to the fullest ✨ #GoodVibes #ChatMe</p>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5 text-white/50 text-xs"><Heart className="w-3.5 h-3.5" /> 2.4k</div>
                <div className="flex items-center gap-1.5 text-white/50 text-xs"><MessageCircle className="w-3.5 h-3.5" /> 128</div>
                <div className="flex items-center gap-1.5 text-white/50 text-xs"><Globe className="w-3.5 h-3.5" /> Public</div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -right-3 top-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">🔥 Trending</div>
            <div className="absolute -left-3 bottom-8 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">✨ New post!</div>
          </div>

          {/* Feature chips */}
          <div className="flex gap-3 mb-8 flex-wrap justify-center">
            {FEATURES.map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2">
                <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${color} flex items-center justify-center`}>
                  <Icon className="w-3 h-3 text-white" />
                </div>
                <span className="text-white/80 text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div className="text-center mb-2">
            <h2 className="text-white text-2xl font-bold leading-tight">
              Connect, Share &{" "}
              <span className="bg-gradient-to-r from-[#E91E63] to-[#FFC107] bg-clip-text text-transparent">Vibe</span>
            </h2>
            <p className="text-white/50 text-sm mt-2 max-w-xs mx-auto leading-relaxed">
              Join millions sharing moments, building friendships, and discovering content that moves you.
            </p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="w-full space-y-3 mt-6">
          <Link
            to="/signup"
            className="flex items-center justify-center w-full py-4 rounded-2xl bg-gradient-to-r from-[#E91E63] to-[#FF5722] text-white font-bold text-base shadow-xl active:scale-95 transition-transform"
            style={{ boxShadow: "0 8px 32px rgba(233, 30, 99, 0.4)" }}
          >
            <Zap className="w-5 h-5 mr-2" />
            Get Started — It's Free
          </Link>
          <Link
            to="/login"
            className="flex items-center justify-center w-full py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-base active:scale-95 transition-transform"
          >
            I already have an account
          </Link>
          <p className="text-center text-white/30 text-xs pt-1">
            By continuing, you agree to our{" "}
            <Link to="/terms" className="text-white/50 underline">Terms</Link> &{" "}
            <Link to="/privacy-policy" className="text-white/50 underline">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
