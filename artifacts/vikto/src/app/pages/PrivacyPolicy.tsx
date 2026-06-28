import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, Lock, Eye, Database, Share2, Globe, Shield, Bell, User, Trash2, Mail } from "lucide-react";

const LAST_UPDATED = "June 28, 2026";

const Section = ({ id, icon: Icon, title, children }: { id: string; icon: React.ElementType; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-20">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E91E63]/20 to-[#FF5722]/20 border border-white/10 flex items-center justify-center flex-shrink-0">
        <Icon className="text-[#E91E63]" style={{ width: 18, height: 18 }} />
      </div>
      <h2 className="text-white font-bold text-lg">{title}</h2>
    </div>
    <div className="pl-12 space-y-3 text-white/60 text-sm leading-relaxed">{children}</div>
  </section>
);

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex gap-2.5">
    <span className="text-[#E91E63] mt-1 flex-shrink-0">•</span>
    <span>{children}</span>
  </li>
);

const DataRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex gap-3 py-2 border-b border-white/8 last:border-0">
    <span className="text-white/40 text-xs w-40 flex-shrink-0">{label}</span>
    <span className="text-white/65 text-xs">{value}</span>
  </div>
);

export function PrivacyPolicy() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/signup");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg,#0f0c29 0%,#302b63 60%,#24243e 100%)",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#E91E63] via-[#FF5722] to-[#FFC107]" />
      <div className="absolute w-72 h-72 rounded-full bg-blue-600/8 blur-3xl -top-20 -right-20 pointer-events-none" />

      {/* Sticky header */}
      <header className="sticky top-0 z-40 px-5 py-4 flex items-center gap-4 border-b border-white/10" style={{ background: "rgba(15,12,41,0.85)", backdropFilter: "blur(20px)" }}>
        <button onClick={handleBack} className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-white font-bold text-base leading-tight">Privacy Policy</h1>
          <p className="text-white/30 text-xs">Last updated: {LAST_UPDATED}</p>
        </div>
        <div className="ml-auto">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" />
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-5 py-8 space-y-10">

          {/* Intro */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
            <p className="text-white/80 text-sm leading-relaxed">
              At ChatMe, your privacy is a core value — not an afterthought. This Privacy Policy explains what personal data we collect, why we collect it, how we use and protect it, and the choices and rights you have. Please read this carefully.
            </p>
          </div>

          {/* Quick summary table */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#E91E63]" /> At a Glance
            </h3>
            <div className="space-y-0">
              <DataRow label="Data controller" value="ChatMe Inc., San Francisco, CA" />
              <DataRow label="Data we collect" value="Account info, profile, content, usage data, device info" />
              <DataRow label="Why we collect it" value="To operate, improve, and personalize the Service" />
              <DataRow label="Do we sell your data?" value="No. We do not sell personal information to third parties." />
              <DataRow label="Data retention" value="As long as your account is active + up to 90 days post-deletion" />
              <DataRow label="Your rights" value="Access, correct, export, delete, opt-out (see Section 8)" />
              <DataRow label="Contact" value="privacy@chatme.app" />
            </div>
          </div>

          <Section id="section-1" icon={Database} title="1. Information We Collect">
            <p><strong className="text-white/80">A. Information you provide directly:</strong></p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">Account data:</strong> Email address, password (stored as a hashed value — we never store your plain-text password), username, and full name when you register.</Bullet>
              <Bullet><strong className="text-white/70">Profile data:</strong> Profile photo, bio, phone number (optional), location (city/region), and country.</Bullet>
              <Bullet><strong className="text-white/70">Content:</strong> Posts, photos, videos, comments, likes, messages, stories, and any other content you create, upload, or share.</Bullet>
              <Bullet><strong className="text-white/70">Communications:</strong> Messages you send to other users via our messaging feature, and any support requests or feedback you send to us.</Bullet>
              <Bullet><strong className="text-white/70">Verification data:</strong> OTP codes (processed in memory only, never permanently stored) used to verify your email address.</Bullet>
            </ul>
            <p className="mt-3"><strong className="text-white/80">B. Information collected automatically:</strong></p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">Usage data:</strong> Pages visited, features used, content viewed, search queries, interactions (likes, shares, follows), time and duration of use.</Bullet>
              <Bullet><strong className="text-white/70">Device data:</strong> IP address, device type, operating system, browser type and version, device identifiers (for mobile), language settings, and time zone.</Bullet>
              <Bullet><strong className="text-white/70">Log data:</strong> Server logs including request times, error logs, and referring URLs.</Bullet>
              <Bullet><strong className="text-white/70">Cookies & tracking:</strong> Session cookies, preference cookies, analytics cookies, and similar technologies (see Section 6).</Bullet>
            </ul>
            <p className="mt-3"><strong className="text-white/80">C. Information from third parties:</strong></p>
            <ul className="space-y-2 mt-2">
              <Bullet>If you connect third-party accounts (e.g., sharing posts to other platforms), we may receive limited information from those services as permitted by their privacy policies and your settings on those platforms.</Bullet>
              <Bullet>Analytics partners may provide aggregated, anonymized insights about how users interact with the Service.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-2" icon={Eye} title="2. How We Use Your Information">
            <p>We use your information for the following purposes:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">Providing the Service:</strong> Creating and managing your account, authenticating you, enabling you to post and interact with content, and delivering messages.</Bullet>
              <Bullet><strong className="text-white/70">Personalization:</strong> Showing you relevant content, suggested connections, and personalized feeds based on your activity and preferences.</Bullet>
              <Bullet><strong className="text-white/70">Communications:</strong> Sending you service notifications (security alerts, account activity), product updates, and — where you've opted in — marketing emails.</Bullet>
              <Bullet><strong className="text-white/70">Safety & Security:</strong> Detecting and preventing fraud, spam, abuse, and violations of our Terms of Service. Investigating reports and enforcing our policies.</Bullet>
              <Bullet><strong className="text-white/70">Analytics & Improvement:</strong> Understanding how users use the Service to improve features, fix bugs, and develop new functionality. Analytics data is aggregated and anonymized where possible.</Bullet>
              <Bullet><strong className="text-white/70">Legal Compliance:</strong> Complying with applicable laws, regulations, legal processes, and governmental requests. Establishing, exercising, or defending legal claims.</Bullet>
            </ul>
            <p className="mt-3">
              <strong className="text-white/80">Legal basis (for EEA/UK users):</strong> We process your data under the following legal bases: contractual necessity (to provide the Service), legitimate interests (safety, fraud prevention, improvement), legal obligation, and — where required — your consent.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-3" icon={Share2} title="3. Information Sharing & Disclosure">
            <p className="font-medium text-white/75">We do not sell, rent, or trade your personal information. Period.</p>
            <p className="mt-3">We share information in the following limited circumstances:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">With other users:</strong> Your public profile, posts, and activity are visible to other ChatMe users as per your privacy settings. Private messages are shared only with intended recipients.</Bullet>
              <Bullet><strong className="text-white/70">Service providers:</strong> We use trusted third-party companies to help operate the Service (cloud hosting, email delivery, analytics, customer support). They access your data only to perform services on our behalf and are bound by data processing agreements.</Bullet>
              <Bullet><strong className="text-white/70">Legal requirements:</strong> We may disclose information when required by law, court order, or governmental authority, or when we believe disclosure is necessary to protect the rights, property, or safety of ChatMe, our users, or the public.</Bullet>
              <Bullet><strong className="text-white/70">Business transfers:</strong> In the event of a merger, acquisition, or sale of assets, user data may be transferred. We will notify you via email and prominent in-app notice before your data is transferred and becomes subject to a different privacy policy.</Bullet>
              <Bullet><strong className="text-white/70">With your consent:</strong> We may share your information for other purposes with your explicit consent.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-4" icon={Database} title="4. Data Retention">
            <p>We retain your personal information for as long as your account is active or as needed to provide the Service. Specifically:</p>
            <div className="mt-2 bg-white/5 border border-white/10 rounded-xl p-4 space-y-0">
              <DataRow label="Account data" value="Retained while account is active. Deleted within 90 days of account deletion." />
              <DataRow label="Content you post" value="Deleted upon account deletion, except where others have interacted (within 90 days)." />
              <DataRow label="Messages" value="Stored until deleted by you or the recipient. Cleared on account deletion." />
              <DataRow label="Analytics data" value="Retained in aggregated, anonymized form indefinitely." />
              <DataRow label="Log data" value="Retained for up to 12 months for security and debugging." />
              <DataRow label="Legal hold data" value="Retained as long as required by applicable law or active legal proceedings." />
            </div>
            <p className="mt-3">After the retention period, data is securely deleted or anonymized so it can no longer identify you.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-5" icon={Shield} title="5. Security">
            <p>We take data security seriously and implement industry-standard measures to protect your information:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">Encryption in transit:</strong> All data transmitted between your device and our servers is encrypted using TLS 1.3.</Bullet>
              <Bullet><strong className="text-white/70">Encryption at rest:</strong> Sensitive data (including passwords, which are hashed using bcrypt) is encrypted at rest.</Bullet>
              <Bullet><strong className="text-white/70">Access controls:</strong> Strict role-based access controls ensure only authorized personnel can access user data, and only when necessary.</Bullet>
              <Bullet><strong className="text-white/70">Security audits:</strong> We conduct regular security assessments and penetration testing.</Bullet>
              <Bullet><strong className="text-white/70">Incident response:</strong> In the event of a data breach affecting your rights, we will notify you and relevant authorities within 72 hours, as required by law.</Bullet>
            </ul>
            <p className="mt-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-3 text-yellow-300/70 text-xs">
              Despite our best efforts, no security system is impenetrable. Please use a strong, unique password and enable any available account security features.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-6" icon={Globe} title="6. Cookies & Tracking Technologies">
            <p>We use the following types of cookies and similar technologies:</p>
            <div className="mt-2 space-y-3">
              {[
                { name: "Essential cookies", desc: "Required for the Service to function (session management, authentication). Cannot be disabled.", canOpt: false },
                { name: "Preference cookies", desc: "Remember your settings and preferences (dark mode, language, notification settings).", canOpt: true },
                { name: "Analytics cookies", desc: "Help us understand how users interact with the Service so we can improve it. Data is anonymized.", canOpt: true },
                { name: "Security cookies", desc: "Used to detect and prevent security threats, fraud, and abuse.", canOpt: false },
              ].map(({ name, desc, canOpt }) => (
                <div key={name} className="flex gap-3 bg-white/5 rounded-xl p-3">
                  <div className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${canOpt ? "bg-green-400" : "bg-orange-400"}`} />
                  <div>
                    <p className="text-white/70 text-xs font-medium">{name}</p>
                    <p className="text-white/40 text-xs mt-0.5">{desc}</p>
                    <p className={`text-xs mt-0.5 ${canOpt ? "text-green-400/70" : "text-orange-400/70"}`}>{canOpt ? "Can be opted out" : "Required — cannot be disabled"}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3">You can manage most cookies through your browser settings. Note that disabling certain cookies may impair the functionality of the Service.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-7" icon={User} title="7. Children's Privacy (COPPA Compliance)">
            <p>
              ChatMe is not directed at children under 13 years of age. We do not knowingly collect personal information from children under 13. If we learn that we have collected personal information from a child under 13 without parental consent, we will promptly delete that information.
            </p>
            <p>
              If you are between 13 and 17, a parent or legal guardian must review and agree to these Terms and our Privacy Policy before you may use the Service.
            </p>
            <p>
              If you believe we have inadvertently collected information from a child under 13, please contact us immediately at <span className="text-[#E91E63]">privacy@chatme.app</span>.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-8" icon={Bell} title="8. Your Rights & Choices">
            <p>Depending on your location, you may have the following rights regarding your personal data:</p>
            <div className="mt-2 space-y-2">
              {[
                { right: "Access", desc: "Request a copy of the personal data we hold about you." },
                { right: "Correction", desc: "Request that we correct inaccurate or incomplete information." },
                { right: "Deletion", desc: "Request deletion of your personal data (\"right to be forgotten\")." },
                { right: "Portability", desc: "Request a machine-readable export of your data." },
                { right: "Opt-out", desc: "Opt out of marketing emails at any time via the unsubscribe link." },
                { right: "Restriction", desc: "Request that we restrict processing of your data in certain circumstances." },
                { right: "Objection", desc: "Object to processing based on legitimate interests (including profiling)." },
                { right: "Withdraw consent", desc: "Withdraw consent where processing is based on consent, without affecting prior processing." },
              ].map(({ right, desc }) => (
                <div key={right} className="flex gap-3 items-start">
                  <span className="text-[#E91E63] text-xs font-bold mt-0.5 w-24 flex-shrink-0">{right}</span>
                  <span className="text-white/50 text-xs">{desc}</span>
                </div>
              ))}
            </div>
            <p className="mt-3">
              To exercise any of these rights, go to <strong className="text-white/70">Settings → Privacy → Your Data</strong> in the app, or email us at <span className="text-[#E91E63]">privacy@chatme.app</span>. We will respond within 30 days (or within the timeframe required by applicable law).
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-9" icon={Globe} title="9. International Data Transfers">
            <p>ChatMe is based in the United States. Your information may be transferred to and processed in the U.S. or other countries whose data protection laws may differ from those in your country.</p>
            <p>For users in the European Economic Area (EEA), United Kingdom, and Switzerland, we transfer personal data to the U.S. using appropriate safeguards, including:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>Standard Contractual Clauses (SCCs) approved by the European Commission.</Bullet>
              <Bullet>Data Processing Agreements with all sub-processors handling EU/UK personal data.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-10" icon={Shield} title="10. Your GDPR Rights (EU/UK Users)">
            <p>If you are located in the European Economic Area (EEA) or United Kingdom, you have specific rights under the General Data Protection Regulation (GDPR) or UK GDPR:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>All rights listed in Section 8 above apply to you under the GDPR.</Bullet>
              <Bullet>You have the right to lodge a complaint with your local data protection authority (DPA) if you believe your rights have been violated.</Bullet>
              <Bullet>Our legal basis for processing your data is: contract performance (Art. 6(1)(b)), legitimate interests (Art. 6(1)(f)), legal obligation (Art. 6(1)(c)), and consent (Art. 6(1)(a)) where applicable.</Bullet>
            </ul>
            <p className="mt-2">Our EU Representative can be reached at: <span className="text-[#E91E63]">eu-rep@chatme.app</span></p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-11" icon={Shield} title="11. California Privacy Rights (CCPA/CPRA)">
            <p>If you are a California resident, the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA) grant you additional rights:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">Right to know:</strong> You have the right to know what personal information we collect, use, disclose, and sell (we don't sell your data).</Bullet>
              <Bullet><strong className="text-white/70">Right to delete:</strong> You may request deletion of your personal information, subject to certain exceptions.</Bullet>
              <Bullet><strong className="text-white/70">Right to opt-out of sale:</strong> We do not sell personal information. No opt-out is needed.</Bullet>
              <Bullet><strong className="text-white/70">Right to non-discrimination:</strong> We will not discriminate against you for exercising your CCPA rights.</Bullet>
              <Bullet><strong className="text-white/70">Right to correct:</strong> You can request correction of inaccurate personal information.</Bullet>
              <Bullet><strong className="text-white/70">Right to limit use of sensitive personal information:</strong> You may limit our use of sensitive personal information to the purposes specified in the CPRA.</Bullet>
            </ul>
            <p className="mt-2">To exercise these rights, email <span className="text-[#E91E63]">privacy@chatme.app</span> or use the in-app data management tools.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-12" icon={Trash2} title="12. Data Deletion & Account Closure">
            <p>You can request deletion of your account and associated data at any time:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/70">In-app:</strong> Go to Settings → Account → Delete Account. The process is immediate and irreversible.</Bullet>
              <Bullet><strong className="text-white/70">By email:</strong> Send a deletion request to <span className="text-[#E91E63]">privacy@chatme.app</span> from your registered email address.</Bullet>
            </ul>
            <p className="mt-3">Upon deletion:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>Your profile, posts, and personal data will be deleted within 90 days.</Bullet>
              <Bullet>Some data may be retained longer to comply with legal obligations, resolve disputes, or enforce agreements.</Bullet>
              <Bullet>Aggregated, anonymized data derived from your activity may remain as it cannot identify you.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-13" icon={Bell} title="13. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. When we make significant changes, we will:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>Update the "Last Updated" date at the top of this page.</Bullet>
              <Bullet>Notify you via email to your registered address.</Bullet>
              <Bullet>Display a prominent notice in the app for at least 14 days.</Bullet>
            </ul>
            <p className="mt-2">We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-14" icon={Mail} title="14. Contact & Data Protection Officer">
            <p>For any privacy-related questions, requests, or concerns, please contact us:</p>
            <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-4 space-y-0">
              <DataRow label="Privacy team" value="privacy@chatme.app" />
              <DataRow label="Data Protection Officer" value="dpo@chatme.app" />
              <DataRow label="EU Representative" value="eu-rep@chatme.app" />
              <DataRow label="Mailing address" value="ChatMe Inc., 100 Mission Street Suite 100, San Francisco, CA 94105, USA" />
              <DataRow label="Response time" value="We aim to respond within 30 days" />
            </div>
          </Section>

          {/* Footer */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
            <p className="text-white/30 text-xs leading-relaxed">
              Your privacy matters to us. We are committed to being transparent about how we handle your data and giving you meaningful control over your information.
            </p>
            <p className="text-white/20 text-xs mt-2">© {new Date().getFullYear()} ChatMe Inc. All rights reserved.</p>
          </div>

          <div className="pb-8" />
        </div>
      </div>
    </div>
  );
}
