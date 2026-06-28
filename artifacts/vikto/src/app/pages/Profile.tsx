import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  Grid, Video, Bookmark, Settings, Bell, MoreVertical, MapPin, Calendar,
  Link2, Plus, BadgeCheck, TrendingUp, Gift, BarChart3, Lock, Sparkles,
  Star, Crown, Zap, ShoppingBag, Users, Play,
} from "lucide-react";
import { MediaViewer } from "../components/MediaViewer";
import { useApp, hasTier, TIER_META } from "../context/AppContext";

const ALL_LINKS = [
  "vibehub.me/armenam",
  "portfolio.armenam.com",
  "twitter.com/armenam244",
  "youtube.com/@armenam",
  "armenam.chatme.app",
  "shop.armenam.com",
  "podcast.armenam.com",
  "newsletter.armenam.com",
  "merch.armenam.com",
  "linktree.me/armenam",
];

const USER_POSTS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1476673160081-cf065607f449?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
];

const HIGHLIGHTS = [
  { name: "Sunsets 🌅", image: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=100&h=100&fit=crop" },
  { name: "Travel ✈️", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=100&fit=crop" },
  { name: "Coffee ☕", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop" },
  { name: "Flowers 🌸", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=100&h=100&fit=crop" },
  { name: "My Dog 🐶", image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=100&h=100&fit=crop" },
];

function LockedFeaturePill({ label, tier }: { label: string; tier: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/pricing")}
      className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-dashed border-gray-300 text-xs text-gray-400 hover:border-[#E91E63] hover:text-[#E91E63] transition-all"
    >
      <Lock className="w-3 h-3" /> {label} <span className="text-[10px] opacity-60">({tier}+)</span>
    </button>
  );
}

export function Profile() {
  const { subscriptionTier } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"posts" | "reels" | "saved" | "shop" | "analytics">("posts");
  const [showMediaViewer, setShowMediaViewer] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  const isPlus = hasTier(subscriptionTier, "plus");
  const isPremium = hasTier(subscriptionTier, "premium");
  const isCreator = hasTier(subscriptionTier, "creator");
  const isBusiness = hasTier(subscriptionTier, "business");
  const isEnterprise = hasTier(subscriptionTier, "enterprise");
  const isFree = subscriptionTier === "free";

  const meta = TIER_META[subscriptionTier];

  const maxLinks = isPremium ? 10 : isPlus ? 3 : 1;
  const visibleLinks = ALL_LINKS.slice(0, maxLinks);

  const avatarRingClass = isBusiness || isEnterprise
    ? "from-yellow-400 via-amber-400 to-yellow-500"
    : isCreator
    ? "from-orange-400 via-amber-400 to-orange-500"
    : isPremium
    ? "from-[#E91E63] via-pink-400 to-rose-500"
    : isPlus
    ? "from-violet-400 via-purple-400 to-violet-600"
    : "from-yellow-400 to-pink-600";

  const headerGradient = isEnterprise
    ? "from-yellow-600 to-amber-500"
    : isBusiness
    ? "from-blue-600 to-indigo-500"
    : isCreator
    ? "from-orange-500 to-amber-500"
    : isPremium
    ? "from-[#E91E63] to-[#FF5722]"
    : isPlus
    ? "from-violet-600 to-[#E91E63]"
    : "from-[#E91E63] to-[#FF5722]";

  const tabs: { id: "posts" | "reels" | "saved" | "shop" | "analytics"; icon: React.ElementType; label: string; minTier?: "creator" | "business" }[] = [
    { id: "posts", icon: Grid, label: "Posts" },
    { id: "reels", icon: Video, label: "Reels" },
    { id: "saved", icon: Bookmark, label: "Saved" },
    { id: "shop", icon: ShoppingBag, label: "Shop", minTier: "business" },
    { id: "analytics", icon: BarChart3, label: "Analytics", minTier: "creator" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className={`bg-gradient-to-r ${headerGradient} px-4 py-3 sticky top-0 z-40 shadow-lg`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-white font-bold text-lg">@armenam244</h1>
            {subscriptionTier !== "free" && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white">
                {meta.badge} {meta.name}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button><Bell className="w-6 h-6 text-white" /></button>
            <div className="relative">
              <button onClick={() => setShowMore(!showMore)}>
                <MoreVertical className="w-6 h-6 text-white" />
              </button>
              {showMore && (
                <div className="absolute right-0 top-8 bg-white rounded-xl shadow-lg py-2 w-44 z-10">
                  <Link to="/settings" className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-gray-700 text-sm">
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                  <Link to="/edit-profile" className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-gray-700 text-sm">
                    Edit Profile
                  </Link>
                  <Link to="/pricing" className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-[#E91E63] text-sm font-medium">
                    <Crown className="w-4 h-4" /> Upgrade Plan
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile Hero */}
      <div className={`bg-gradient-to-b ${headerGradient} px-4 pb-6 pt-4`}>
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar with tier ring */}
          <div className="relative">
            <div className={`w-24 h-24 rounded-full p-0.5 bg-gradient-to-br ${avatarRingClass} ${isPlus ? "shadow-lg shadow-violet-500/30" : ""} ${isPremium && !isCreator ? "shadow-lg shadow-pink-500/30" : ""} ${isCreator ? "shadow-lg shadow-orange-500/30" : ""}`}
              style={isPlus ? { animation: "spin 4s linear infinite" } : undefined}
            >
              <img
                src="https://i.pravatar.cc/150?img=30"
                alt="Profile"
                className="w-full h-full rounded-full border-3 border-white object-cover"
                style={{ animation: "none" }}
              />
            </div>
            {/* Online indicator */}
            <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white" />
          </div>

          {/* Name / Badge / Handle */}
          <div className="flex-1 text-white pt-2">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-xl">Armenam</h2>

              {/* Verified badge — Premium+ only */}
              {isPremium && !isCreator && !isBusiness && (
                <div title="Verified (Premium)">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#1877F2" />
                    <path d="M8 12l2.5 2.5L16 9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}

              {/* Creator badge */}
              {isCreator && !isBusiness && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#F9731644", color: "#F97316" }}>
                  🎨 Creator
                </span>
              )}

              {/* Business badge */}
              {isBusiness && !isEnterprise && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#2563EB44", color: "#FACC15" }}>
                  ⭐ Business
                </span>
              )}

              {/* Enterprise badge */}
              {isEnterprise && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#F59E0B44", color: "#F59E0B" }}>
                  ♦ Enterprise
                </span>
              )}

              {/* Plus badge (when only Plus, not higher) */}
              {isPlus && !isPremium && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#8B5CF644", color: "#C4B5FD" }}>
                  ✦ Plus
                </span>
              )}

              {/* Lock icon for free users — tap to see what badge they'd get */}
              {isFree && (
                <button onClick={() => navigate("/pricing")} title="Get verified" className="opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.3)" />
                    <path d="M9 12.5L11 14.5L15 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 1" />
                  </svg>
                </button>
              )}
            </div>

            <p className="text-sm text-white/80 mb-1">@armenam244</p>
            {isPremium && (
              <p className="text-xs text-white/60">armenam.chatme.app</p>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-around mb-4 bg-white/15 backdrop-blur-sm rounded-2xl py-4">
          <div className="text-center">
            <div className="font-bold text-2xl text-white">128</div>
            <div className="text-xs text-white/80">Posts</div>
          </div>
          <div className="text-center border-x border-white/20 px-6">
            <div className="font-bold text-2xl text-white">3.2K</div>
            <div className="text-xs text-white/80">Followers</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-2xl text-white">512</div>
            <div className="text-xs text-white/80">Following</div>
          </div>
          {isCreator && (
            <div className="text-center border-l border-white/20 px-4">
              <div className="font-bold text-2xl text-white">84</div>
              <div className="text-xs text-white/80">Paid Subs</div>
            </div>
          )}
        </div>

        {/* Creator quick stats */}
        {isCreator && (
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { label: "Views (7d)", value: "24.6K", icon: TrendingUp },
              { label: "Tips received", value: "$142", icon: Gift },
              { label: "Reach boost", value: "+30%", icon: Sparkles },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-white/15 backdrop-blur-sm rounded-xl p-2.5 text-center">
                <Icon className="w-4 h-4 text-white/70 mx-auto mb-1" />
                <p className="text-white font-bold text-sm">{value}</p>
                <p className="text-white/60 text-[10px]">{label}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bio Section */}
      <div className="bg-white px-4 py-4">
        <h3 className="font-bold text-gray-900 mb-1">Digital creator ✨</h3>
        <p className="text-sm text-gray-600 mb-3 leading-relaxed">
          Sharing little moments, big dreams and good vibes 🌸{"\n"}Let's enjoy life together 👋
        </p>

        {/* Bio meta (location, joined, links) */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-[#E91E63]" />
            <span>Montenegro</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4 text-[#E91E63]" />
            <span>Joined March 2022</span>
          </div>
        </div>

        {/* Links in bio — tier-gated */}
        <div className="flex flex-wrap gap-2 mb-4">
          {visibleLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="flex items-center gap-1 text-xs text-[#E91E63] font-medium px-2.5 py-1 rounded-full bg-pink-50 hover:bg-pink-100 transition-colors"
            >
              <Link2 className="w-3 h-3" /> {link}
            </a>
          ))}
          {!isPlus && (
            <LockedFeaturePill label="3 more links" tier="Plus" />
          )}
          {isPlus && !isPremium && (
            <LockedFeaturePill label="7 more links" tier="Premium" />
          )}
        </div>

        {/* Profile Actions */}
        <div className="flex gap-2 mb-5">
          <Link
            to="/edit-profile"
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl text-center text-sm transition-colors"
          >
            Edit Profile
          </Link>
          <Link
            to="/settings"
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl text-center text-sm transition-colors"
          >
            Settings
          </Link>
          <Link
            to="/create-story"
            className="w-10 h-10 bg-gradient-to-r from-[#E91E63] to-[#FF5722] rounded-xl flex items-center justify-center shadow-md"
          >
            <Plus className="w-5 h-5 text-white" />
          </Link>
        </div>

        {/* Story Highlights */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 border-b border-gray-100">
          <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-[#E91E63] transition-colors">
              <Plus className="w-6 h-6 text-gray-400" />
            </div>
            <span className="text-xs text-gray-500">New</span>
          </div>
          {HIGHLIGHTS.map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-[#E91E63] to-[#FF5722]">
                <img src={h.image} alt={h.name} className="w-full h-full rounded-full object-cover border-2 border-white cursor-pointer" />
              </div>
              <span className="text-xs text-gray-700 max-w-[64px] text-center truncate">{h.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Upgrade Banner — only for Free & Plus users ── */}
      {!isPremium && (
        <div className="mx-4 my-3 rounded-2xl overflow-hidden shadow-sm border border-[#E91E63]/20">
          <div className="p-4" style={{ background: "linear-gradient(135deg,#1a1a2e,#12122a)" }}>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: isFree ? "linear-gradient(135deg,#E91E63,#FF5722)" : "linear-gradient(135deg,#8B5CF6,#E91E63)" }}>
                {isFree ? <Crown className="w-5 h-5 text-white" /> : <Zap className="w-5 h-5 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm">
                  {isFree ? "Get your verified badge ✓" : "Upgrade to Premium ✓"}
                </p>
                <p className="text-white/50 text-xs mt-0.5">
                  {isFree
                    ? "Stand out with a blue checkmark, video calls, 90% fewer ads & more"
                    : "Unlock verified checkmark, 10 links, video header & live streaming"}
                </p>
              </div>
            </div>

            {/* Preview pills showing what they'd get */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {(isFree
                ? ["✓ Blue badge", "Video calls", "90% ad-free", "Live streaming", "10 links in bio"]
                : ["✓ Verified badge", "Video header", "10 links", "Live streaming", "5K char posts"]
              ).map((f) => (
                <span key={f} className="text-[11px] px-2 py-0.5 rounded-full text-white/60 border border-white/15">{f}</span>
              ))}
            </div>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate("/pricing")}
                className="flex-1 py-2.5 rounded-xl font-bold text-white text-xs"
                style={{ background: isFree ? "linear-gradient(135deg,#E91E63,#FF5722)" : "linear-gradient(135deg,#8B5CF6,#E91E63)" }}
              >
                {isFree ? "Upgrade to Premium →" : "Upgrade now →"}
              </button>
              <button
                onClick={() => navigate("/pricing")}
                className="px-4 py-2.5 rounded-xl font-semibold text-white/60 text-xs border border-white/15 hover:bg-white/5 transition-colors"
              >
                Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Creator Monetization Strip */}
      {isCreator && (
        <div className="mx-4 my-3 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4" style={{ background: "linear-gradient(135deg,#F9731622,#F59E0B22)", border: "1px solid #F9731633" }}>
            <p className="text-orange-700 font-bold text-sm mb-3 flex items-center gap-2">
              <Gift className="w-4 h-4" /> Monetization — Live
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Monthly earnings", value: "$284", color: "text-orange-600" },
                { label: "Paid subscribers", value: "84", color: "text-orange-600" },
                { label: "Tips this month", value: "$142", color: "text-orange-600" },
              ].map(({ label, value, color }) => (
                <div key={label} className="text-center">
                  <p className={`font-bold text-lg ${color}`}>{value}</p>
                  <p className="text-orange-900/50 text-[10px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Business Info Strip */}
      {isBusiness && (
        <div className="mx-4 my-3 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4" style={{ background: "linear-gradient(135deg,#2563EB22,#1D4ED822)", border: "1px solid #2563EB33" }}>
            <p className="text-blue-700 font-bold text-sm mb-2 flex items-center gap-2">
              <Star className="w-4 h-4 fill-blue-700" /> Business Profile
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-blue-800/70">
              <span className="bg-blue-100 px-2 py-1 rounded-lg">Mon–Fri 9am–6pm</span>
              <span className="bg-blue-100 px-2 py-1 rounded-lg">⚡ Responds in &lt;1hr</span>
              <span className="bg-blue-100 px-2 py-1 rounded-lg">📦 50 products</span>
              <span className="bg-blue-100 px-2 py-1 rounded-lg">💼 For hire</span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-14 z-30">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map(({ id, icon: Icon, label, minTier }) => {
            const locked = minTier && !hasTier(subscriptionTier, minTier);
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  if (locked) navigate("/pricing");
                  else setActiveTab(id);
                }}
                className={`flex-shrink-0 py-3 px-3 flex items-center justify-center gap-1.5 border-b-2 transition-colors relative ${
                  active ? "border-[#E91E63] text-[#E91E63]" : "border-transparent text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{label}</span>
                {locked && <Lock className="w-3 h-3 absolute top-2 right-1 text-gray-300" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "analytics" && isCreator ? (
        <div className="bg-white p-4 space-y-4">
          <p className="font-bold text-gray-900 text-base">Analytics (Last 30 days)</p>
          {[
            { label: "Profile views", value: "12,840", change: "+18%", positive: true },
            { label: "Post impressions", value: "84,200", change: "+31%", positive: true },
            { label: "New followers", value: "1,120", change: "+9%", positive: true },
            { label: "Engagement rate", value: "4.8%", change: "-0.3%", positive: false },
            { label: "Video views", value: "34,500", change: "+44%", positive: true },
            { label: "Link clicks", value: "2,340", change: "+22%", positive: true },
          ].map(({ label, value, change, positive }) => (
            <div key={label} className="flex items-center justify-between py-3 border-b border-gray-50">
              <p className="text-gray-700 font-medium text-sm">{label}</p>
              <div className="text-right">
                <p className="text-gray-900 font-bold text-sm">{value}</p>
                <p className={`text-xs font-semibold ${positive ? "text-green-500" : "text-red-400"}`}>{change}</p>
              </div>
            </div>
          ))}
        </div>
      ) : activeTab === "shop" && isBusiness ? (
        <div className="bg-white p-4">
          <p className="font-bold text-gray-900 text-base mb-3">My Shop</p>
          <div className="grid grid-cols-2 gap-3">
            {["Preset Pack Vol.1", "LUT Bundle", "Merch Hoodie", "Photo Course"].map((item, i) => (
              <div key={item} className="rounded-xl border border-gray-100 overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-pink-100 to-orange-100 flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-pink-300" />
                </div>
                <div className="p-2">
                  <p className="text-gray-800 font-semibold text-sm">{item}</p>
                  <p className="text-[#E91E63] font-bold text-sm">${[12, 25, 45, 79][i]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white grid grid-cols-3 gap-0.5">
          {USER_POSTS.map((post, index) => (
            <button
              key={index}
              onClick={() => { setSelectedImageIndex(index); setShowMediaViewer(true); }}
              className="aspect-square relative group overflow-hidden"
            >
              <img
                src={post}
                alt={`Post ${index + 1}`}
                className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
              />
              {index === 5 && (
                <div className="absolute top-1.5 right-1.5 bg-white/90 rounded-md p-0.5">
                  <Video className="w-3.5 h-3.5 text-[#E91E63]" />
                </div>
              )}
              {/* Creator watermark */}
              {isCreator && index === 0 && (
                <div className="absolute bottom-1 left-1 bg-orange-500/80 rounded px-1 py-0.5">
                  <p className="text-white text-[9px] font-bold">🔥 TRENDING</p>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {showMediaViewer && (
        <MediaViewer
          images={USER_POSTS}
          initialIndex={selectedImageIndex}
          onClose={() => setShowMediaViewer(false)}
          username="armenam244"
          avatar="https://i.pravatar.cc/150?img=30"
        />
      )}
    </div>
  );
}
