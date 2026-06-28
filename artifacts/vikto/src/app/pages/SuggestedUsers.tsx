import { useState } from "react";
import { useNavigate } from "react-router";
import { UserPlus, Check, ChevronRight, Users } from "lucide-react";

const SUGGESTED = [
  { id: 1, name: "Armenam Hayrapetyan", username: "armenam_", mutual: 5, avatar: "A", grad: "from-pink-500 to-rose-500", bio: "Living life to the fullest ✨" },
  { id: 2, name: "Sara Williams", username: "sara.w", mutual: 3, avatar: "S", grad: "from-violet-500 to-purple-600", bio: "Photographer & traveler 📸" },
  { id: 3, name: "Mike Chen", username: "mikechen", mutual: 8, avatar: "M", grad: "from-blue-500 to-cyan-500", bio: "Coffee enthusiast ☕ Dev" },
  { id: 4, name: "Nia Johnson", username: "niaj_", mutual: 1, avatar: "N", grad: "from-green-500 to-emerald-500", bio: "Music is my therapy 🎵" },
  { id: 5, name: "Luka Petrov", username: "luka.p", mutual: 6, avatar: "L", grad: "from-orange-500 to-amber-500", bio: "Sports & fitness 💪" },
  { id: 6, name: "Emma Davis", username: "emmadavis", mutual: 2, avatar: "E", grad: "from-fuchsia-500 to-pink-500", bio: "Art & design lover 🎨" },
  { id: 7, name: "James Wilson", username: "jwilson", mutual: 4, avatar: "J", grad: "from-teal-500 to-cyan-600", bio: "Tech entrepreneur 🚀" },
  { id: 8, name: "Olivia Park", username: "olivia.p", mutual: 7, avatar: "O", grad: "from-red-500 to-rose-600", bio: "Chef & food blogger 🍳" },
];

export function SuggestedUsers() {
  const navigate = useNavigate();
  const [followed, setFollowed] = useState<Set<number>>(new Set());

  const toggle = (id: number) => {
    setFollowed((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleDone = () => navigate("/");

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
      <div className="absolute w-72 h-72 rounded-full bg-violet-500/10 blur-3xl -top-24 -right-16 pointer-events-none" />

      {/* Header */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center shadow-lg">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg leading-tight">People you may know</h2>
              <p className="text-white/40 text-xs">Based on your connections</p>
            </div>
          </div>
          <button
            onClick={handleDone}
            className="text-white/40 text-sm hover:text-white/70 transition-colors flex items-center gap-1"
          >
            Skip <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Follow count badge */}
        {followed.size > 0 && (
          <div className="mt-3 bg-[#E91E63]/20 border border-[#E91E63]/30 rounded-xl px-4 py-2 flex items-center justify-between">
            <span className="text-[#E91E63] text-sm font-semibold">Following {followed.size} {followed.size === 1 ? "person" : "people"}</span>
            <Check className="w-4 h-4 text-[#E91E63]" />
          </div>
        )}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="max-w-sm mx-auto space-y-3">
          {SUGGESTED.map((user) => {
            const isFollowed = followed.has(user.id);
            return (
              <div
                key={user.id}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex items-center gap-4 transition-all"
                style={{ boxShadow: isFollowed ? "0 0 0 1px rgba(233,30,99,0.3)" : undefined }}
              >
                {/* Avatar */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${user.grad} flex items-center justify-center flex-shrink-0 shadow-lg`}
                >
                  <span className="text-white text-xl font-black">{user.avatar}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm leading-tight truncate">{user.name}</p>
                  <p className="text-white/40 text-xs mb-0.5">@{user.username}</p>
                  <p className="text-white/50 text-xs truncate">{user.bio}</p>
                  <p className="text-white/30 text-xs mt-0.5">{user.mutual} mutual friends</p>
                </div>

                {/* Follow button */}
                <button
                  onClick={() => toggle(user.id)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                    isFollowed
                      ? "bg-white/10 border border-white/20 text-white/60"
                      : "text-white border border-[#E91E63]/60"
                  }`}
                  style={isFollowed ? {} : { background: "linear-gradient(135deg,#E91E63,#FF5722)", boxShadow: "0 3px 12px rgba(233,30,99,0.3)" }}
                >
                  {isFollowed ? (
                    <><Check className="w-3 h-3" /> Following</>
                  ) : (
                    <><UserPlus className="w-3 h-3" /> Follow</>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-6">
        <div className="max-w-sm mx-auto">
          <button
            onClick={handleDone}
            className="w-full py-4 rounded-2xl font-bold text-sm text-white active:scale-[0.98] transition-all"
            style={{ background: "linear-gradient(135deg,#E91E63,#FF5722)", boxShadow: "0 6px 24px rgba(233,30,99,0.4)" }}
          >
            {followed.size > 0 ? `Follow ${followed.size} & Go to Home →` : "Go to Home →"}
          </button>
        </div>
      </div>
    </div>
  );
}
