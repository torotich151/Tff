import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft, Check, X, ChevronDown, ChevronUp, Sparkles, Zap, Crown,
  Star, Building2, Globe, Lock, Play, Camera, MessageCircle, BarChart3,
  ShoppingBag, Shield, Users, Mic, Video, BadgeCheck, Palette, Link2,
  TrendingUp, Gift, Repeat, BookMarked, Bell, RefreshCw
} from "lucide-react";
import { useApp, SubscriptionTier, TIER_ORDER, TIER_META, hasTier } from "../context/AppContext";
import { detectCurrency, convertPrice, CurrencyInfo, CURRENCIES } from "../utils/currency";

type Billing = "monthly" | "annual";

const MONTHLY_PRICES_USD: Record<SubscriptionTier, number> = {
  free: 0, plus: 4, premium: 10, creator: 20, business: 79, enterprise: 0,
};

const ANNUAL_DISCOUNT = 0.2;

function annualMonthly(usd: number) {
  return parseFloat((usd * (1 - ANNUAL_DISCOUNT)).toFixed(2));
}

const TIER_FEATURES: Record<SubscriptionTier, { categories: { name: string; icon: React.ElementType; items: string[] }[] }> = {
  free: {
    categories: [
      { name: "Profile", icon: Camera, items: ["Photo, bio & 1 link in bio", "Standard username", "Light / dark theme"] },
      { name: "Content", icon: Zap, items: ["Text posts up to 500 chars", "4 photos per post", "2-minute 720p video", "Basic filters & stickers", "1 pinned post"] },
      { name: "Discovery", icon: Globe, items: ["Algorithmic feed", "Trending topics (limited)", "Basic search"] },
      { name: "Messaging", icon: MessageCircle, items: ["Direct messages", "Group chats up to 20 people", "Basic emoji reactions"] },
      { name: "Engagement", icon: Star, items: ["Like, comment, share, repost", "Basic polls (2 options)", "Save up to 100 posts"] },
      { name: "Privacy", icon: Shield, items: ["Public / private toggle", "Block & mute users", "SMS 2FA"] },
    ],
  },
  plus: {
    categories: [
      { name: "Profile", icon: Camera, items: ["Animated profile photo", "Profile themes & accent colors", "Up to 3 links in bio", "Location badge", "Custom app icon (iOS/Android)"] },
      { name: "Content", icon: Zap, items: ["Edit posts within 30 minutes", "Undo send (30-second window)", "Text posts up to 1,000 chars", "10-minute 1080p video", "8 photos per post", "50 drafts", "5 scheduled posts", "Advanced filters & editing", "Custom fonts", "GIF keyboard", "3 pinned posts"] },
      { name: "Discovery", icon: Globe, items: ["Chronological feed option", "Following-only feed", "Advanced search filters", "10 keyword mutes", "30% fewer ads"] },
      { name: "Messaging", icon: MessageCircle, items: ["Voice messages up to 5 min", "Message effects (confetti, fireworks)", "Custom chat wallpapers", "Group chats up to 50 people", "Read receipt toggle", "Typing indicator toggle"] },
      { name: "Engagement", icon: Star, items: ["Advanced polls (4 options)", "Quiz posts", "Save up to 500 posts", "3 bookmark folders", "Hide like counts"] },
      { name: "Storage", icon: BookMarked, items: ["Higher quality photo uploads", "Video auto-captions", "5GB cloud storage"] },
      { name: "Support", icon: Bell, items: ["Priority email support (24–48hr)"] },
    ],
  },
  premium: {
    categories: [
      { name: "Verification", icon: BadgeCheck, items: ["Blue verified checkmark ✓", "Priority in replies & mentions", "Verified-only replies (per post)", "Anti-impersonation protection"] },
      { name: "Profile", icon: Camera, items: ["Profile video header", "Up to 10 links in bio", "Custom URL (username.chatme.app)", "NFT profile picture", "Professional layout"] },
      { name: "Content", icon: Zap, items: ["Edit posts anytime (with history)", "Undo send (5-minute window)", "Long-form posts up to 5,000 chars", "30-minute 4K video", "20 photos per post", "Threaded post series", "Live streaming up to 4 hours", "Co-streaming (2 users)", "Screen sharing in live", "Unlimited drafts & scheduled posts", "10 pinned posts", "Post templates"] },
      { name: "Discovery", icon: Globe, items: ["90% ad-free experience", "Advanced algorithm controls", "Topic subscriptions", "Early trend access", "100 keyword mutes"] },
      { name: "Messaging", icon: MessageCircle, items: ["1-on-1 video calls (1 hour)", "Voice calls", "Disappearing messages", "Screenshot notifications", "End-to-end encryption (opt-in)", "Group chats up to 200 people", "Group admin controls", "Broadcast channels (1K subscribers)"] },
      { name: "Monetization", icon: Gift, items: ["Receive tips & gifts", "Up to 100 paid subscribers", "Paywalled single posts", "Creator dashboard (basic)"] },
      { name: "Storage", icon: BookMarked, items: ["4K photo uploads", "HDR video", "RAW image upload", "50GB cloud storage", "Media studio (basic)"] },
      { name: "Support", icon: Bell, items: ["Priority chat support (4–8hr)"] },
    ],
  },
  creator: {
    categories: [
      { name: "Content", icon: Zap, items: ["Unlimited video up to 4 hours", "Unlimited live streaming", "Co-streaming up to 4 users", "Multi-camera streaming", "RTMP / OBS integration", "Calendar view scheduler", "Bulk upload tools", "A/B post format testing", "Auto-crosspost to platforms"] },
      { name: "Analytics", icon: BarChart3, items: ["Advanced analytics dashboard", "Follower demographics & growth", "Engagement rate trends", "Best performing content", "Audience active times", "Competitor comparison", "CSV / PDF export", "Live stream real-time stats", "Revenue analytics"] },
      { name: "Monetization", icon: Gift, items: ["Paid subscriptions (unlimited)", "Custom pricing tiers", "Exclusive subscriber content", "Tips with reduced platform fee", "Ad revenue sharing (eligibility)", "Brand partnership marketplace", "Sponsored content tools", "Affiliate link tracking", "Merch integration (shop tab)", "Ticketed audio Spaces"] },
      { name: "Community", icon: Users, items: ["Community forum tab", "Auto-filter moderation", "2 team member assistants", "Content approval workflows", "Groups up to 1,000 members", "Custom subscriber loyalty badges"] },
      { name: "Storage", icon: BookMarked, items: ["Media Studio Pro (full suite)", "Multi-track video editing", "Green screen effects", "Sound effects library", "Stock media access", "100GB cloud storage", "CDN acceleration"] },
      { name: "Discovery", icon: TrendingUp, items: ["+30% algorithm reach boost", "Priority suggested placement", "Trending topic eligibility", "Hashtag analytics"] },
      { name: "Support", icon: Bell, items: ["Dedicated account manager (10K+ followers)", "Priority phone support", "Exclusive creator workshops", "Early beta feature access"] },
    ],
  },
  business: {
    categories: [
      { name: "Brand Identity", icon: Building2, items: ["Gold ⭐ business verification badge", "Business profile (hours, location, services)", "Up to 10 profile admins", "API access (high rate limits)"] },
      { name: "Advertising", icon: TrendingUp, items: ["Ad credits included monthly", "Advanced ad targeting", "Promoted post boosts", "Lead generation forms (in-app)", "Conversion tracking (pixel)", "A/B testing for ads"] },
      { name: "Customer Service", icon: MessageCircle, items: ["Auto-DM welcome & FAQ bots", "Quick reply templates", "Message labels & organization", "DM assignment to team members", "Response time badge"] },
      { name: "E-Commerce", icon: ShoppingBag, items: ["Full product catalog shop tab", "In-app checkout", "Product tagging in posts & live", "Inventory management", "Order tracking integration", "Multiple payment gateways"] },
      { name: "Team", icon: Users, items: ["Team workspace up to 50 members", "Multi-stage approval workflows", "Team content calendar", "Shared asset library", "Brand guidelines enforcement", "SSO / SAML integration"] },
      { name: "API & Integrations", icon: Globe, items: ["Full API (enterprise rate limits)", "Webhook support", "CRM integrations (Salesforce, HubSpot)", "Analytics integrations (GA, Tableau)", "Custom app integrations"] },
      { name: "Security", icon: Shield, items: ["Advanced admin controls", "6-month audit logs", "Data retention policies", "GDPR / CCPA tools", "Legal hold capabilities"] },
      { name: "Support", icon: Bell, items: ["24/7 dedicated support", "99.9% SLA uptime guarantee", "Quarterly business reviews", "Custom onboarding"] },
    ],
  },
  enterprise: {
    categories: [
      { name: "Multi-Account", icon: Building2, items: ["Agency dashboard (100+ accounts)", "White-label options", "Automated client reporting", "Unified billing"] },
      { name: "Security", icon: Shield, items: ["SOC 2 compliance", "Custom data residency", "Advanced threat detection", "Penetration testing"] },
      { name: "Custom Dev", icon: Zap, items: ["Custom feature roadmap input", "Dedicated engineering support", "Private beta access", "Custom integrations"] },
    ],
  },
};

const KEY_FEATURES: Record<SubscriptionTier, { icon: React.ElementType; text: string }[]> = {
  free: [
    { icon: Camera, text: "Basic profile & photo" },
    { icon: Zap, text: "Unlimited text & photo posts" },
    { icon: MessageCircle, text: "Direct messages & group chats" },
    { icon: Globe, text: "Algorithmic discovery feed" },
    { icon: Shield, text: "Public/private & basic 2FA" },
  ],
  plus: [
    { icon: Video, text: "10-min 1080p videos" },
    { icon: Mic, text: "Voice messages in DMs" },
    { icon: Palette, text: "Animated avatar & profile themes" },
    { icon: Link2, text: "3 links in bio" },
    { icon: Zap, text: "Edit posts, drafts & scheduling" },
    { icon: BadgeCheck, text: "30% fewer ads" },
  ],
  premium: [
    { icon: BadgeCheck, text: "Blue verified ✓ badge" },
    { icon: Video, text: "Video & voice calls" },
    { icon: Shield, text: "End-to-end encrypted DMs" },
    { icon: Globe, text: "90% ad-free experience" },
    { icon: Play, text: "Live streaming up to 4 hours" },
    { icon: Gift, text: "Receive tips & paid subscribers" },
  ],
  creator: [
    { icon: BarChart3, text: "Advanced analytics dashboard" },
    { icon: Gift, text: "Unlimited paid subscriptions" },
    { icon: TrendingUp, text: "+30% algorithm reach boost" },
    { icon: Play, text: "Unlimited live streaming" },
    { icon: Camera, text: "Media Studio Pro" },
    { icon: Users, text: "2 team assistant accounts" },
  ],
  business: [
    { icon: Building2, text: "Gold business verification badge" },
    { icon: ShoppingBag, text: "Full e-commerce & shop tab" },
    { icon: TrendingUp, text: "Ad credits & advanced targeting" },
    { icon: Users, text: "Team workspace (50 members)" },
    { icon: Globe, text: "Full API & CRM integrations" },
    { icon: Shield, text: "Audit logs & compliance tools" },
  ],
  enterprise: [
    { icon: Building2, text: "Agency dashboard (100+ accounts)" },
    { icon: Globe, text: "White-label options" },
    { icon: Shield, text: "SOC 2 & custom data residency" },
    { icon: Zap, text: "Custom feature development" },
    { icon: Bell, text: "Dedicated engineering support" },
    { icon: Star, text: "Private beta access" },
  ],
};

const ADDONS = [
  { icon: BookMarked, name: "Extra Storage", price: 2, unit: "/ 50 GB / mo", desc: "Cloud media storage top-up" },
  { icon: BadgeCheck, name: "Custom Badge", price: 5, unit: "/ mo", desc: "Unique profile badge design" },
  { icon: BarChart3, name: "Analytics Export API", price: 10, unit: "/ mo", desc: "Automated CSV/PDF data pulls" },
  { icon: TrendingUp, name: "Priority Algorithm", price: 15, unit: "/ mo", desc: "48-hour reach boost window" },
  { icon: Star, name: "Verified Organization", price: 1000, unit: "/ mo", desc: "Gold check + affiliate badges" },
  { icon: Sparkles, name: "AI Assistant", price: 20, unit: "/ mo", desc: "Content suggestions & auto-replies" },
  { icon: Globe, name: "Translation API", price: 5, unit: "/ mo", desc: "Auto-translate all content" },
  { icon: Shield, name: "Advanced Moderation AI", price: 30, unit: "/ mo", desc: "Auto-filter toxic content" },
];

const PROFILE_PREVIEW_FEATURES: Record<SubscriptionTier, { badge: string; badgeColor: string; avatarRing: string; links: string[]; extras: string[] }> = {
  free:       { badge: "", badgeColor: "", avatarRing: "border-gray-500", links: ["yourwebsite.com"], extras: [] },
  plus:       { badge: "Plus ✦", badgeColor: "#8B5CF6", avatarRing: "border-violet-400", links: ["portfolio.com", "twitter.com/me", "linkedin.com/me"], extras: ["Location badge", "Animated avatar ring", "Profile accent color"] },
  premium:    { badge: "✓ Verified", badgeColor: "#3B82F6", avatarRing: "border-blue-400", links: ["me.chatme.app", "portfolio.com", "shop.com", "podcast.com", "newsletter.com"], extras: ["Blue checkmark", "Profile video header", "Custom URL", "NFT avatar support"] },
  creator:    { badge: "🎨 Creator", badgeColor: "#F97316", avatarRing: "border-orange-400", links: ["shop.com", "merch.com", "podcast.com"], extras: ["Creator badge", "Analytics chip", "Subscriber count", "Merch tab", "Tips enabled"] },
  business:   { badge: "⭐ Business", badgeColor: "#2563EB", avatarRing: "border-blue-400", links: ["business.com", "shop.com", "support.com"], extras: ["Gold badge", "Business hours", "Product catalog", "Contact button", "Response time"] },
  enterprise: { badge: "♦ Enterprise", badgeColor: "#F59E0B", avatarRing: "border-yellow-400", links: ["enterprise.com"], extras: ["Full white-label", "Multi-admin", "Custom branding", "Custom domain"] },
};

function ProfilePreviewModal({ tier, onClose }: { tier: SubscriptionTier; onClose: () => void }) {
  const meta = TIER_META[tier];
  const preview = PROFILE_PREVIEW_FEATURES[tier];
  const navigate = useNavigate();
  const { subscriptionTier, setSubscriptionTier } = useApp();

  const isCurrentTier = subscriptionTier === tier;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)" }}>
      <div className="w-full max-w-sm animate-fade-in">
        <button onClick={onClose} className="flex items-center gap-2 text-white/50 hover:text-white mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to plans
        </button>

        <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{ background: "linear-gradient(160deg,#1a1a2e,#16213e)" }}>
          <div className="h-28 relative" style={{ background: `linear-gradient(135deg,${meta.color}88,${meta.color}44)` }}>
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
            {tier === "premium" || tier === "creator" || tier === "business" || tier === "enterprise" ? (
              <div className="absolute inset-0 flex items-center justify-end p-4">
                <div className="text-6xl opacity-20 font-black text-white">PREVIEW</div>
              </div>
            ) : null}
            <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center text-white/70 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 pb-5">
            <div className="flex items-end justify-between -mt-10 mb-4">
              <div className="relative">
                <div className={`w-20 h-20 rounded-2xl border-4 ${preview.avatarRing} flex items-center justify-center text-3xl font-black text-white shadow-xl`}
                  style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}88)` }}>
                  A
                </div>
                {tier !== "free" && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-[#16213e]" />
                )}
                {(tier === "plus" || tier === "premium" || tier === "creator" || tier === "business" || tier === "enterprise") && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full border-2 border-[#16213e] text-xs flex items-center justify-center"
                    style={{ background: meta.color }}>
                    {TIER_META[tier].badge.split(" ")[0] || "✦"}
                  </div>
                )}
              </div>
              <div className="flex gap-4 text-center pb-2">
                {[["284", "Posts"], ["12.4K", "Followers"], ["891", "Following"]].map(([n, l]) => (
                  <div key={l}>
                    <p className="text-white font-bold text-sm">{n}</p>
                    <p className="text-white/40 text-xs">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-white font-bold text-base">Alex Johnson</span>
              {preview.badge && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${preview.badgeColor}22`, color: preview.badgeColor }}>
                  {preview.badge}
                </span>
              )}
            </div>
            <p className="text-white/40 text-xs mb-2">@alexj{tier !== "free" && tier !== "plus" ? " · alexj.chatme.app" : ""}</p>
            <p className="text-white/65 text-xs mb-3">Content creator & developer. Building the future one post at a time ✨</p>

            {preview.links.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {preview.links.map((l) => (
                  <span key={l} className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: `${meta.color}22`, color: meta.color }}>
                    <Link2 className="w-3 h-3" /> {l}
                  </span>
                ))}
              </div>
            )}

            {preview.extras.length > 0 && (
              <div className="bg-white/5 rounded-xl p-3 mb-4">
                <p className="text-white/30 text-xs uppercase tracking-wide mb-2">{meta.name} Unlocks</p>
                <div className="grid grid-cols-2 gap-1">
                  {preview.extras.map((e) => (
                    <div key={e} className="flex items-center gap-1.5 text-xs" style={{ color: meta.color }}>
                      <Check className="w-3 h-3 flex-shrink-0" /> <span className="text-white/60">{e}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tier === "free" && (
              <div className="bg-white/5 rounded-xl p-3 mb-4">
                <p className="text-white/30 text-xs uppercase tracking-wide mb-2">What you're missing</p>
                <div className="grid grid-cols-2 gap-1">
                  {["Verified badge", "Voice messages", "Video calls", "Profile themes"].map((e) => (
                    <div key={e} className="flex items-center gap-1.5 text-xs text-white/30">
                      <Lock className="w-3 h-3 flex-shrink-0 text-white/20" /> {e}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isCurrentTier ? (
              <div className="w-full py-3 rounded-xl text-center text-sm font-bold border border-white/20 text-white/50">
                ✓ Your current plan
              </div>
            ) : (
              <button
                onClick={() => {
                  if (tier !== "enterprise") {
                    setSubscriptionTier(tier);
                    onClose();
                  } else {
                    onClose();
                    navigate("/pricing#enterprise");
                  }
                }}
                className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all active:scale-[0.98]"
                style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)`, boxShadow: `0 6px 20px ${meta.color}44` }}
              >
                {tier === "enterprise" ? "Contact Sales" : `Upgrade to ${meta.name}`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AllFeaturesModal({ tier, onClose, currency, billing }: { tier: SubscriptionTier; onClose: () => void; currency: CurrencyInfo; billing: Billing }) {
  const meta = TIER_META[tier];
  const features = TIER_FEATURES[tier];
  const { setSubscriptionTier, subscriptionTier } = useApp();
  const monthlyUSD = MONTHLY_PRICES_USD[tier];
  const priceUSD = billing === "annual" ? annualMonthly(monthlyUSD) : monthlyUSD;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <button onClick={onClose} className="flex items-center gap-2 text-white/50 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Plans
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ background: meta.color }}>
            {meta.badge || "F"}
          </div>
          <span className="text-white font-bold">{meta.name}</span>
        </div>
        <button onClick={onClose} className="text-white/40 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6 pb-32">
        {features.categories.map(({ name, icon: Icon, items }) => (
          <div key={name}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${meta.color}22` }}>
                <Icon className="w-4 h-4" style={{ color: meta.color }} />
              </div>
              <h3 className="text-white font-semibold text-sm">{name}</h3>
            </div>
            <div className="space-y-2 pl-9">
              {items.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: meta.color }} />
                  <span className="text-white/60 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="h-4" />
      </div>

      <div className="absolute bottom-0 inset-x-0 p-5 border-t border-white/10" style={{ background: "rgba(10,10,20,0.95)", backdropFilter: "blur(20px)" }}>
        {tier !== "enterprise" && tier !== "free" && subscriptionTier !== tier && (
          <button
            onClick={() => { setSubscriptionTier(tier); onClose(); }}
            className="w-full py-4 rounded-xl font-bold text-white text-sm"
            style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)`, boxShadow: `0 6px 20px ${meta.color}44` }}
          >
            Get {meta.name} · {convertPrice(priceUSD, currency)}<span className="font-normal opacity-70">/mo</span>
          </button>
        )}
        {tier === "enterprise" && (
          <button className="w-full py-4 rounded-xl font-bold text-white text-sm" style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)` }}>
            Contact Sales →
          </button>
        )}
      </div>
    </div>
  );
}

interface TierCardProps {
  tier: SubscriptionTier;
  billing: Billing;
  currency: CurrencyInfo;
  isPopular?: boolean;
  isBestValue?: boolean;
  onPreview: () => void;
  onViewAll: () => void;
}

function TierCard({ tier, billing, currency, isPopular, isBestValue, onPreview, onViewAll }: TierCardProps) {
  const { subscriptionTier, setSubscriptionTier } = useApp();
  const meta = TIER_META[tier];
  const monthlyUSD = MONTHLY_PRICES_USD[tier];
  const priceUSD = billing === "annual" ? annualMonthly(monthlyUSD) : monthlyUSD;
  const annualTotalUSD = monthlyUSD * 12 * (1 - ANNUAL_DISCOUNT);
  const isCurrent = subscriptionTier === tier;
  const isOwned = hasTier(subscriptionTier, tier) && !isCurrent;

  const TIER_ICONS: Record<SubscriptionTier, React.ElementType> = {
    free: Star, plus: Zap, premium: Crown, creator: Sparkles, business: Building2, enterprise: Globe,
  };
  const Icon = TIER_ICONS[tier];

  return (
    <div
      className={`relative rounded-3xl overflow-hidden flex-shrink-0 w-72 transition-all ${isPopular ? "scale-[1.02] shadow-2xl" : ""}`}
      style={{
        background: "linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))",
        border: isPopular ? `2px solid ${meta.color}` : "1px solid rgba(255,255,255,0.12)",
        boxShadow: isPopular ? `0 20px 60px ${meta.color}33` : undefined,
      }}
    >
      {isPopular && (
        <div className="text-center py-2 text-xs font-bold text-white tracking-wide" style={{ background: `linear-gradient(90deg,${meta.color},${meta.color}cc)` }}>
          ⭐ MOST POPULAR
        </div>
      )}
      {isBestValue && !isPopular && (
        <div className="text-center py-2 text-xs font-bold tracking-wide" style={{ background: `${meta.color}22`, color: meta.color }}>
          🏆 BEST VALUE
        </div>
      )}

      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}88)` }}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-none">{meta.name}</h3>
            {isCurrent && <span className="text-xs" style={{ color: meta.color }}>Your plan</span>}
          </div>
        </div>

        <div className="mb-5">
          {tier === "enterprise" ? (
            <div>
              <p className="text-3xl font-black text-white">Custom</p>
              <p className="text-white/40 text-xs mt-0.5">Contact us for pricing</p>
            </div>
          ) : tier === "free" ? (
            <div>
              <p className="text-3xl font-black text-white">Free</p>
              <p className="text-white/40 text-xs mt-0.5">No credit card needed</p>
            </div>
          ) : (
            <div>
              <div className="flex items-end gap-1">
                <span className="text-3xl font-black text-white">{convertPrice(priceUSD, currency)}</span>
                <span className="text-white/40 text-sm mb-1">/mo</span>
              </div>
              {billing === "annual" && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-white/30 line-through text-xs">{convertPrice(monthlyUSD * currency.rate, currency)}</span>
                  <span className="text-green-400 text-xs font-semibold bg-green-400/10 px-2 py-0.5 rounded-full">Save 20%</span>
                </div>
              )}
              {billing === "annual" && (
                <p className="text-white/30 text-xs mt-0.5">Billed {convertPrice(annualTotalUSD, currency)}/year</p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 mb-5">
          {KEY_FEATURES[tier].map(({ icon: FIcon, text }) => (
            <div key={text} className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${meta.color}22` }}>
                <FIcon className="w-3 h-3" style={{ color: meta.color }} />
              </div>
              <span className="text-white/65 text-xs">{text}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onViewAll}
          className="w-full text-center text-xs mb-4 py-1.5 rounded-lg transition-all hover:bg-white/5"
          style={{ color: meta.color }}
        >
          View all features →
        </button>

        <div className="flex gap-2">
          <button
            onClick={onPreview}
            className="flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-all hover:bg-white/5"
            style={{ borderColor: `${meta.color}44`, color: meta.color }}
          >
            Preview profile
          </button>
          {tier === "enterprise" ? (
            <button className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-[0.97]"
              style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)` }}>
              Contact Sales
            </button>
          ) : tier === "free" || isCurrent ? (
            <button disabled className="flex-1 py-2.5 rounded-xl text-xs font-bold border border-white/15 text-white/30">
              {isCurrent ? "Current plan" : "Get started"}
            </button>
          ) : isOwned ? (
            <button disabled className="flex-1 py-2.5 rounded-xl text-xs font-bold border border-white/15 text-white/30">
              Included ✓
            </button>
          ) : (
            <button
              onClick={() => setSubscriptionTier(tier)}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-[0.97]"
              style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)`, boxShadow: `0 4px 16px ${meta.color}33` }}
            >
              {hasTier(subscriptionTier, "plus") ? "Switch plan" : "Upgrade"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const GAMIFICATION = [
  { icon: Gift, title: "Loyalty Rewards", desc: "Earn a free month after every 6 consecutive billing months" },
  { icon: Users, title: "Referral Program", desc: "Give a friend 1 month free — you get 1 month free too" },
  { icon: RefreshCw, title: "Annual Discount", desc: "Save 20% when you commit to a yearly plan" },
  { icon: Star, title: "Student Discount", desc: "50% off any paid plan with a verified .edu email address" },
  { icon: Sparkles, title: "Creator Grants", desc: "Apply for 1 year free Premium (eligibility criteria apply)" },
  { icon: TrendingUp, title: "Tier Progression", desc: "Track your journey to the next tier with a visual progress bar" },
];

const REGIONAL = [
  { flag: "🇰🇪", market: "Kenya / East Africa", methods: "M-Pesa payments", desc: "KES pricing, mobile data bundle add-ons" },
  { flag: "🇳🇬", market: "Nigeria", methods: "Paystack", desc: "NGN pricing, USSD subscription management" },
  { flag: "🇮🇳", market: "India", methods: "UPI / Razorpay", desc: "INR pricing, heavily discounted annual plans, regional languages" },
  { flag: "🇧🇷", market: "Brazil", methods: "Pix payments", desc: "BRL pricing, WhatsApp integration" },
  { flag: "🇪🇺", market: "European Union", methods: "All major methods", desc: "GDPR-compliant data export, VAT-inclusive pricing" },
  { flag: "🇦🇺", market: "Australia / NZ", methods: "Credit card / PayPal", desc: "AUD / NZD pricing, local GST compliance" },
];

export function Pricing() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subscriptionTier } = useApp();

  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<CurrencyInfo>(CURRENCIES["USD"]);
  const [currencyLoaded, setCurrencyLoaded] = useState(false);
  const [previewTier, setPreviewTier] = useState<SubscriptionTier | null>(null);
  const [featuresForTier, setFeaturesForTier] = useState<SubscriptionTier | null>(null);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [currencySearch, setCurrencySearch] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    detectCurrency().then((c) => {
      setCurrency(c);
      setCurrencyLoaded(true);
    });
  }, []);

  const handleBack = () => {
    if (location.key !== "default") navigate(-1);
    else navigate("/");
  };

  const filteredCurrencies = Object.values(CURRENCIES).filter(
    (c) => c.code.toLowerCase().includes(currencySearch.toLowerCase()) || c.name.toLowerCase().includes(currencySearch.toLowerCase())
  );

  const TIERS_ORDER: SubscriptionTier[] = ["free", "plus", "premium", "creator", "business", "enterprise"];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(160deg,#0a0a14 0%,#12122a 50%,#0e0e1e 100%)", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E91E63] via-[#8B5CF6] to-[#F97316]" />
      <div className="absolute w-96 h-96 rounded-full bg-violet-600/5 blur-3xl -top-32 -right-32 pointer-events-none" />
      <div className="absolute w-80 h-80 rounded-full bg-pink-600/5 blur-3xl bottom-40 -left-32 pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-40 px-5 py-4 flex items-center gap-4 border-b border-white/8" style={{ background: "rgba(10,10,20,0.85)", backdropFilter: "blur(20px)" }}>
        <button onClick={handleBack} className="w-9 h-9 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center hover:bg-white/15 transition-colors">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-white font-bold text-base">ChatMe Plans</h1>
          <p className="text-white/30 text-xs">Pick the plan that fits you</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setShowCurrencyPicker(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/8 border border-white/12 text-xs text-white/70 hover:bg-white/15 transition-colors"
          >
            {currencyLoaded ? `${currency.flag} ${currency.code}` : "$ USD"}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Hero */}
        <div className="text-center px-5 pt-8 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-xs text-white/50 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            {subscriptionTier === "free" ? "Upgrade to unlock powerful features" : `You're on ${TIER_META[subscriptionTier].name} — manage your plan below`}
          </div>
          <h2 className="text-white text-3xl font-black mb-2 leading-tight">
            Choose your<br />
            <span className="bg-gradient-to-r from-[#E91E63] via-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">ChatMe plan</span>
          </h2>
          <p className="text-white/40 text-sm max-w-xs mx-auto">Every feature that unlocks is real — no false promises, no empty tiers.</p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-3 mb-8 px-5">
          <span className={`text-sm font-medium transition-colors ${billing === "monthly" ? "text-white" : "text-white/40"}`}>Monthly</span>
          <button
            onClick={() => setBilling(billing === "monthly" ? "annual" : "monthly")}
            className="relative w-14 h-7 rounded-full border border-white/20 transition-all"
            style={{ background: billing === "annual" ? "linear-gradient(135deg,#8B5CF6,#E91E63)" : "rgba(255,255,255,0.1)" }}
          >
            <div className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all duration-300 ${billing === "annual" ? "left-7" : "left-0.5"}`} />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-sm font-medium transition-colors ${billing === "annual" ? "text-white" : "text-white/40"}`}>Annual</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">SAVE 20%</span>
          </div>
        </div>

        {/* Tier Cards */}
        <div ref={scrollRef} className="overflow-x-auto pb-4 px-5">
          <div className="flex gap-4 w-max">
            {TIERS_ORDER.map((tier) => (
              <TierCard
                key={tier}
                tier={tier}
                billing={billing}
                currency={currency}
                isPopular={tier === "premium"}
                isBestValue={tier === "creator"}
                onPreview={() => setPreviewTier(tier)}
                onViewAll={() => setFeaturesForTier(tier)}
              />
            ))}
            <div className="w-1 flex-shrink-0" />
          </div>
        </div>

        {/* Scroll hint */}
        <p className="text-center text-white/20 text-xs mt-2 mb-8">← Scroll to explore all plans →</p>

        {/* Comparison quick-glance table */}
        <div className="px-5 mb-10">
          <h3 className="text-white font-bold text-lg mb-4 text-center">Quick comparison</h3>
          <div className="rounded-2xl overflow-hidden border border-white/10">
            {[
              ["Feature", "Free", "Plus", "Premium", "Creator", "Business"],
              ["Text post length", "500", "1K", "5K", "5K+", "5K+"],
              ["Video quality", "720p 2min", "1080p 10min", "4K 30min", "4K unlimited", "4K unlimited"],
              ["Links in bio", "1", "3", "10", "10+", "10+"],
              ["Verified badge", "✗", "✗", "✓ Blue", "✓ Orange", "✓ Gold"],
              ["Video calls", "✗", "✗", "✓", "✓", "✓"],
              ["Live streaming", "✗", "✗", "4 hrs", "Unlimited", "Unlimited"],
              ["Cloud storage", "None", "5 GB", "50 GB", "100 GB", "500 GB"],
              ["Analytics", "None", "Basic", "Post stats", "Advanced", "Business"],
              ["Team members", "1", "1", "1", "2", "50"],
              ["Ad experience", "Full ads", "-30%", "-90%", "-90%", "Custom"],
            ].map((row, i) => (
              <div key={i} className={`grid grid-cols-6 divide-x divide-white/8 ${i === 0 ? "bg-white/8" : i % 2 === 0 ? "bg-white/3" : ""}`}>
                {row.map((cell, j) => (
                  <div key={j} className={`px-2 py-2.5 text-xs ${j === 0 ? "text-white/50 font-medium" : "text-center font-medium"} ${i === 0 ? "text-white/40 text-[10px] uppercase tracking-wide" : cell === "✓" || cell.startsWith("✓") ? "text-green-400" : cell === "✗" ? "text-white/20" : "text-white/70"}`}>
                    {cell}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="px-5 mb-10">
          <h3 className="text-white font-bold text-lg mb-1">Add-ons</h3>
          <p className="text-white/40 text-sm mb-5">Boost any plan with optional extras</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ADDONS.map(({ icon: Icon, name, price, unit, desc }) => (
              <div key={name} className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-violet-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-white/40 text-xs">{desc}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-white font-bold text-sm">{convertPrice(price, currency)}</p>
                  <p className="text-white/30 text-xs">{unit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Adaptations */}
        <div className="px-5 mb-10">
          <h3 className="text-white font-bold text-lg mb-1">Regional Pricing</h3>
          <p className="text-white/40 text-sm mb-5">Local payment methods & currencies available worldwide</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {REGIONAL.map(({ flag, market, methods, desc }) => (
              <div key={market} className="flex gap-3 p-4 rounded-2xl border border-white/10 bg-white/4">
                <span className="text-2xl flex-shrink-0">{flag}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{market}</p>
                  <p className="text-white/60 text-xs font-medium mt-0.5">{methods}</p>
                  <p className="text-white/35 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gamification */}
        <div className="px-5 mb-10">
          <h3 className="text-white font-bold text-lg mb-1">Rewards & Loyalty</h3>
          <p className="text-white/40 text-sm mb-5">Stay with us and we'll reward you for it</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {GAMIFICATION.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-3 p-4 rounded-2xl border border-white/10 bg-white/4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-pink-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{title}</p>
                  <p className="text-white/45 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise CTA */}
        <div id="enterprise" className="mx-5 mb-10 rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg,#F59E0B22,#F97316 22)" }}>
          <div className="p-6 border border-yellow-500/20 rounded-3xl text-center">
            <div className="text-4xl mb-3">♦</div>
            <h3 className="text-white font-bold text-xl mb-2">Enterprise / Agency</h3>
            <p className="text-white/50 text-sm mb-4 max-w-xs mx-auto">Managing 100+ accounts? Need white-label, SOC 2, custom development, or dedicated engineering? Let's talk.</p>
            <button className="px-6 py-3 rounded-xl font-bold text-black text-sm" style={{ background: "linear-gradient(135deg,#F59E0B,#FBBF24)" }}>
              Contact Enterprise Sales →
            </button>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-white/20 text-xs px-5 pb-10">
          All prices shown in {currency.flag} {currency.name}. Prices converted from USD at approximate market rates.<br />
          No surprise charges. Cancel anytime. Upgrade or downgrade instantly.
        </p>
      </div>

      {/* Profile Preview Modal */}
      {previewTier && <ProfilePreviewModal tier={previewTier} onClose={() => setPreviewTier(null)} />}

      {/* All Features Modal */}
      {featuresForTier && (
        <AllFeaturesModal
          tier={featuresForTier}
          onClose={() => setFeaturesForTier(null)}
          currency={currency}
          billing={billing}
        />
      )}

      {/* Currency Picker */}
      {showCurrencyPicker && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)" }}>
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
            <button onClick={() => setShowCurrencyPicker(false)} className="text-white/50 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <input
              autoFocus
              value={currencySearch}
              onChange={(e) => setCurrencySearch(e.target.value)}
              placeholder="Search currency..."
              className="flex-1 bg-transparent text-white placeholder:text-white/30 outline-none text-sm"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredCurrencies.map((c) => (
              <button
                key={c.code}
                onClick={() => { setCurrency(c); localStorage.setItem("chatme_currency", c.code); setShowCurrencyPicker(false); setCurrencySearch(""); }}
                className={`w-full flex items-center gap-3 px-5 py-3.5 hover:bg-white/5 transition-colors border-b border-white/5 ${c.code === currency.code ? "bg-white/8" : ""}`}
              >
                <span className="text-xl w-8">{c.flag}</span>
                <span className="text-white font-medium text-sm">{c.code}</span>
                <span className="text-white/40 text-sm">{c.name}</span>
                <span className="ml-auto text-white/30 text-xs">{c.symbol}</span>
                {c.code === currency.code && <Check className="w-4 h-4 text-[#E91E63]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
