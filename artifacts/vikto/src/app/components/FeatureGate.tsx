import { ReactNode, useState } from "react";
import { useNavigate } from "react-router";
import { Lock, Sparkles, X } from "lucide-react";
import { useApp, SubscriptionTier, hasTier, TIER_META } from "../context/AppContext";

interface FeatureGateProps {
  tier: SubscriptionTier;
  feature: string;
  description?: string;
  children: ReactNode;
}

export function FeatureGate({ tier, feature, description, children }: FeatureGateProps) {
  const { subscriptionTier } = useApp();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  if (hasTier(subscriptionTier, tier)) {
    return <>{children}</>;
  }

  const meta = TIER_META[tier];

  return (
    <>
      <div className="relative">
        <div className="pointer-events-none select-none opacity-50 blur-[0.5px]">{children}</div>
        <button
          onClick={() => setShowModal(true)}
          className="absolute inset-0 flex items-center justify-center rounded-xl transition-all group"
          style={{ background: "rgba(0,0,0,0.35)" }}
        >
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
            style={{ background: `linear-gradient(135deg,${meta.color},${meta.color}cc)` }}
          >
            <Lock className="w-3 h-3" />
            {meta.name}+
          </div>
        </button>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
        >
          <div
            className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl"
            style={{ background: "linear-gradient(160deg,#1a1a2e,#16213e)" }}
          >
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg,${meta.color},${meta.color}88)` }} />
            <div className="p-6">
              <button onClick={() => setShowModal(false)} className="float-right text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: `linear-gradient(135deg,${meta.color}33,${meta.color}22)`, border: `1px solid ${meta.color}44` }}
              >
                <Lock className="w-7 h-7" style={{ color: meta.color }} />
              </div>
              <h3 className="text-white font-bold text-xl text-center mb-2">{feature}</h3>
              <p className="text-white/50 text-sm text-center mb-1">
                {description ?? `This feature is available on ${meta.name} and above.`}
              </p>
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold mx-auto block text-center mb-6 mt-2"
                style={{ background: `${meta.color}22`, color: meta.color }}
              >
                <Sparkles className="w-3 h-3" /> Requires {meta.name} plan
              </div>
              <button
                onClick={() => { setShowModal(false); navigate("/pricing"); }}
                className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg,${meta.color},${meta.color}bb)`,
                  boxShadow: `0 6px 24px ${meta.color}44`,
                }}
              >
                View Plans &amp; Upgrade
              </button>
              <button onClick={() => setShowModal(false)} className="w-full py-3 text-white/40 text-sm hover:text-white/60 transition-colors mt-2">
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
