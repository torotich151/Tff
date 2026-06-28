import { useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  ArrowLeft, ChevronRight, Lock, Bell, Moon, Globe, Shield, Download,
  Eye, UserX, Activity, LogOut, CreditCard, Star, User, Users, MessageCircle,
  Crown, Zap, Sparkles, Building2, Check,
} from "lucide-react";
import { AccountSwitcher } from "../components/AccountSwitcher";
import { useApp, hasTier, TIER_META, TIER_ORDER, SubscriptionTier } from "../context/AppContext";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-[#E91E63] peer-checked:to-[#FF5722]" />
    </label>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{title}</p>
    </div>
  );
}

const TIER_ICONS: Record<SubscriptionTier, React.ElementType> = {
  free: Star, plus: Zap, premium: Crown, creator: Sparkles, business: Building2, enterprise: Globe,
};

const TIER_PERKS: Record<SubscriptionTier, string[]> = {
  free: ["Unlimited posts & DMs", "Public/private toggle", "Basic search & discovery"],
  plus: ["Animated profile + 3 links", "Voice messages & 1080p video", "Edit posts & 30% fewer ads"],
  premium: ["Blue verified ✓ badge", "Video & voice calls + E2EE", "90% ad-free + live streaming"],
  creator: ["Advanced analytics dashboard", "Unlimited paid subscriptions", "+30% algorithm reach boost"],
  business: ["Gold ⭐ business badge", "Full e-commerce shop tab", "Team workspace (50 members)"],
  enterprise: ["Agency dashboard (100+ accounts)", "White-label & custom dev", "SOC 2 & dedicated engineering"],
};

const MONTHLY_PRICES: Record<SubscriptionTier, string> = {
  free: "Free", plus: "$4/mo", premium: "$10/mo", creator: "$20/mo", business: "$79/mo", enterprise: "Custom",
};

export function Settings() {
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode, subscriptionTier } = useApp();
  const [showAccountSwitcher, setShowAccountSwitcher] = useState(false);
  const [privateAccount, setPrivateAccount] = useState(false);
  const [activityStatus, setActivityStatus] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [storyNotifications, setStoryNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  const meta = TIER_META[subscriptionTier];
  const TierIcon = TIER_ICONS[subscriptionTier];
  const tierIdx = TIER_ORDER.indexOf(subscriptionTier);
  const nextTier = tierIdx < TIER_ORDER.length - 1 ? TIER_ORDER[tierIdx + 1] : null;
  const nextMeta = nextTier ? TIER_META[nextTier] : null;

  const isPremium = hasTier(subscriptionTier, "premium");
  const currentLanguage = "English";

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950" style={{ paddingBottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}>
      <header className="bg-gradient-to-r from-[#E91E63] to-[#FF5722] px-4 py-3 flex items-center sticky top-0 z-40 shadow-lg" style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top))" }}>
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6 text-white" /></button>
        <h1 className="text-white font-bold text-lg ml-4">Settings</h1>
      </header>

      {showAccountSwitcher && <AccountSwitcher onClose={() => setShowAccountSwitcher(false)} />}

      <div className="p-4 space-y-4">
        {/* Profile card */}
        <Link to="/profile" className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <div className="relative flex-shrink-0">
            <img src="https://i.pravatar.cc/150?img=30" alt="Profile" className="w-14 h-14 rounded-full object-cover border-2 border-pink-500" />
            {isPremium && (
              <div className="absolute -bottom-0.5 -right-0.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#1877F2" />
                  <path d="M8 12l2.5 2.5L16 9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="font-bold text-gray-900 dark:text-white">Armenam</p>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">@armenam244 · View profile</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
        </Link>

        {/* ── Subscription section — fully dynamic ── */}
        <div className="rounded-2xl shadow-sm overflow-hidden bg-white dark:bg-gray-800">
          <SectionHeader title="Subscription" />

          {/* Current tier card */}
          <div className="p-4" style={{ background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}88)` }}>
                <TierIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-white">{meta.name}</p>
                  {subscriptionTier !== "free" && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: `${meta.color}55` }}>
                      {meta.badge} ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold mt-0.5" style={{ color: meta.color }}>
                  {MONTHLY_PRICES[subscriptionTier]}
                </p>
              </div>
              {nextTier && nextMeta && (
                <button
                  onClick={() => navigate("/pricing")}
                  className="flex-shrink-0 text-xs font-bold px-3 py-1.5 rounded-full text-white"
                  style={{ background: `linear-gradient(135deg,${nextMeta.color},${nextMeta.color}cc)` }}
                >
                  ↑ {nextMeta.name}
                </button>
              )}
            </div>

            {/* Current plan perks */}
            <div className="space-y-1.5 mb-3">
              {TIER_PERKS[subscriptionTier].map((perk) => (
                <div key={perk} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: meta.color }} />
                  <span className="text-white/65 text-xs">{perk}</span>
                </div>
              ))}
            </div>

            {/* Progress bar to next tier */}
            {nextTier && (
              <div className="mb-3">
                <div className="flex items-center justify-between text-[10px] text-white/40 mb-1">
                  <span>{meta.name}</span>
                  <span>{TIER_META[nextTier].name}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${((tierIdx + 1) / TIER_ORDER.length) * 100}%`,
                      background: `linear-gradient(90deg,${meta.color},${meta.color}bb)`,
                    }}
                  />
                </div>
              </div>
            )}

            <button
              onClick={() => navigate("/pricing")}
              className="w-full py-2.5 rounded-xl font-bold text-white text-xs border border-white/15 hover:bg-white/5 transition-colors"
            >
              {subscriptionTier === "free" ? "Upgrade Plan →" : "Manage / Change Plan →"}
            </button>
          </div>

          {/* Manage Plan row */}
          <div className="border-t border-gray-100 dark:border-gray-700">
            <Link to="/pricing" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">View All Plans</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Compare features & pricing</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
          </div>
        </div>

        {/* Account */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <SectionHeader title="Account" />
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            <Link to="/edit-profile" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0"><User className="w-5 h-5 text-purple-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Edit Profile</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Update your bio, photo and info</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>

            <Link to="/change-password" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0"><Lock className="w-5 h-5 text-blue-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Change Password</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">OTP verification required</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>

            <button onClick={() => setShowAccountSwitcher(true)} className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0"><Users className="w-5 h-5 text-teal-500" /></div>
                <div className="text-left">
                  <p className="font-medium text-gray-900 dark:text-white">Multiple Accounts</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Switch between up to 10 accounts</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>

            <Link to="/download-data" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0"><Download className="w-5 h-5 text-green-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Download Your Data</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Get a copy of all your data</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <SectionHeader title="Privacy" />
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-pink-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Private Account</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Only approved followers see your posts</p>
                </div>
              </div>
              <Toggle checked={privateAccount} onChange={setPrivateAccount} />
            </div>
            <Link to="/blocked-accounts" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0"><UserX className="w-5 h-5 text-red-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Blocked Accounts</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Manage who you've blocked</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0"><Activity className="w-5 h-5 text-indigo-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Activity Status</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Show when you're active</p>
                </div>
              </div>
              <Toggle checked={activityStatus} onChange={setActivityStatus} />
            </div>
            <Link to="/who-can-see" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0"><Eye className="w-5 h-5 text-teal-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Who Can See Me</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Control who can see your profile</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
            <Link to="/inbox-privacy" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0"><MessageCircle className="w-5 h-5 text-blue-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Inbox Privacy</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Messages, calls, read receipts</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <SectionHeader title="Notifications" />
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {[
              { icon: <Bell className="w-5 h-5 text-orange-500" />, bg: "bg-orange-100 dark:bg-orange-900/30", title: "Push Notifications", sub: "Likes, comments and follows", val: pushNotifications, set: setPushNotifications },
              { icon: <MessageCircle className="w-5 h-5 text-purple-500" />, bg: "bg-purple-100 dark:bg-purple-900/30", title: "Message Notifications", sub: "Notify on new messages", val: messageNotifications, set: setMessageNotifications },
              { icon: <Eye className="w-5 h-5 text-pink-500" />, bg: "bg-pink-100 dark:bg-pink-900/30", title: "Story Notifications", sub: "Replies to your stories", val: storyNotifications, set: setStoryNotifications },
              { icon: <Globe className="w-5 h-5 text-blue-500" />, bg: "bg-blue-100 dark:bg-blue-900/30", title: "Email Notifications", sub: "Account updates via email", val: emailNotifications, set: setEmailNotifications },
            ].map((item) => (
              <div key={item.title} className="flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center flex-shrink-0`}>{item.icon}</div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.sub}</p>
                  </div>
                </div>
                <Toggle checked={item.val} onChange={item.set} />
              </div>
            ))}
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <SectionHeader title="Appearance" />
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-800 dark:bg-gray-600 flex items-center justify-center flex-shrink-0"><Moon className="w-5 h-5 text-white" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{darkMode ? "Dark theme active" : "Switch to dark theme"}</p>
                </div>
              </div>
              <Toggle checked={darkMode} onChange={toggleDarkMode} />
            </div>
            <Link to="/app-language" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0"><Globe className="w-5 h-5 text-blue-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">App Language</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{currentLanguage}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <SectionHeader title="Support" />
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            <Link to="/report-problem" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-orange-500" /></div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Report a Problem</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Bugs, safety, or account issues</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
            <Link to="/terms" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-gray-500" /></div>
                <p className="font-medium text-gray-700 dark:text-gray-200">Terms & Conditions</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
            <Link to="/privacy-policy" className="flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0"><Lock className="w-5 h-5 text-gray-500" /></div>
                <p className="font-medium text-gray-700 dark:text-gray-200">Privacy Policy</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </Link>
          </div>
        </div>

        {/* Logout */}
        <button onClick={() => navigate("/login")} className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm px-4 py-4 flex items-center justify-center gap-3 text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </button>

        <p className="text-center text-xs text-gray-400 dark:text-gray-600">ChatMe v1.0.0 · {meta.name} plan</p>
      </div>
    </div>
  );
}
