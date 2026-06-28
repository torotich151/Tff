import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, Shield, FileText, AlertTriangle, Scale, Lock, Globe, Ban, Zap, Mail } from "lucide-react";

const LAST_UPDATED = "June 28, 2026";

const Section = ({ id, icon: Icon, title, children }: { id: string; icon: React.ElementType; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-20">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E91E63]/20 to-[#FF5722]/20 border border-white/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4.5 h-4.5 text-[#E91E63]" style={{ width: 18, height: 18 }} />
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

export function Terms() {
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
      <div className="absolute w-72 h-72 rounded-full bg-violet-600/8 blur-3xl -top-20 -right-20 pointer-events-none" />

      {/* Sticky header */}
      <header className="sticky top-0 z-40 px-5 py-4 flex items-center gap-4 border-b border-white/10" style={{ background: "rgba(15,12,41,0.85)", backdropFilter: "blur(20px)" }}>
        <button onClick={handleBack} className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-white font-bold text-base leading-tight">Terms &amp; Conditions</h1>
          <p className="text-white/30 text-xs">Last updated: {LAST_UPDATED}</p>
        </div>
        <div className="ml-auto">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-5 py-8 space-y-10">

          {/* Intro banner */}
          <div className="bg-[#E91E63]/15 border border-[#E91E63]/30 rounded-2xl p-5">
            <p className="text-white/80 text-sm leading-relaxed">
              Please read these Terms and Conditions carefully before using ChatMe. By creating an account or using the app, you agree to be legally bound by these terms. If you disagree with any part, you must not use our service.
            </p>
          </div>

          {/* TOC */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Table of Contents</h3>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                ["1", "Acceptance"],
                ["2", "Eligibility"],
                ["3", "Your Account"],
                ["4", "User Content"],
                ["5", "Prohibited Activities"],
                ["6", "Intellectual Property"],
                ["7", "Privacy"],
                ["8", "DMCA & Copyright"],
                ["9", "Third-Party Services"],
                ["10", "Disclaimers"],
                ["11", "Limitation of Liability"],
                ["12", "Indemnification"],
                ["13", "Termination"],
                ["14", "Governing Law"],
                ["15", "Dispute Resolution"],
                ["16", "Changes to Terms"],
              ].map(([n, label]) => (
                <a key={n} href={`#section-${n}`} className="text-white/40 text-xs hover:text-[#E91E63] transition-colors flex items-center gap-1.5">
                  <span className="text-[#E91E63]/60 font-mono">{n}.</span> {label}
                </a>
              ))}
            </div>
          </div>

          {/* Sections */}
          <Section id="section-1" icon={Shield} title="1. Acceptance of Terms">
            <p>
              By accessing, downloading, installing, or using ChatMe (the "Service"), you ("User," "you," or "your") confirm that you have read, understood, and agree to be bound by these Terms and Conditions ("Terms") and our Privacy Policy, which is incorporated herein by reference.
            </p>
            <p>
              These Terms constitute a legally binding agreement between you and ChatMe Inc. ("ChatMe," "we," "us," or "our"). If you are using the Service on behalf of an organization, you represent and warrant that you have authority to bind that organization to these Terms.
            </p>
            <p>
              Your continued use of the Service after any modifications to these Terms constitutes your acceptance of the updated Terms. If you do not agree to any revision, you must discontinue use of the Service immediately.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-2" icon={Zap} title="2. Eligibility & Age Requirements">
            <p>You must meet all of the following eligibility criteria to use ChatMe:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>You must be at least <strong className="text-white/80">13 years of age</strong>. Users aged 13–17 must have parental or legal guardian consent.</Bullet>
              <Bullet>You must be legally permitted to enter into binding contracts under applicable law.</Bullet>
              <Bullet>You must not have been previously suspended, removed, or banned from ChatMe for any reason.</Bullet>
              <Bullet>You must not be located in a country subject to a U.S. government embargo or designated as a "terrorist supporting" country.</Bullet>
              <Bullet>You must not be on any U.S. government list of prohibited or restricted parties.</Bullet>
            </ul>
            <p className="mt-3">
              ChatMe reserves the right to request proof of age or eligibility at any time. Providing false information about your age is a material breach of these Terms and may result in immediate account termination.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-3" icon={Lock} title="3. Your Account">
            <p><strong className="text-white/80">Registration.</strong> To access certain features, you must register for an account. You agree to provide accurate, current, and complete information and to keep it updated at all times.</p>
            <p><strong className="text-white/80">Security.</strong> You are solely responsible for maintaining the confidentiality of your login credentials. You agree to:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>Choose a strong, unique password and not reuse passwords from other services.</Bullet>
              <Bullet>Never share your password, OTP codes, or account access with anyone.</Bullet>
              <Bullet>Notify ChatMe immediately at <span className="text-[#E91E63]">security@chatme.app</span> if you suspect unauthorized access.</Bullet>
              <Bullet>Log out after each session on shared or public devices.</Bullet>
            </ul>
            <p className="mt-3"><strong className="text-white/80">Responsibility.</strong> You are fully responsible for all activity that occurs under your account, whether or not authorized by you. ChatMe is not liable for any loss or damage arising from unauthorized use of your account credentials.</p>
            <p><strong className="text-white/80">One account per person.</strong> Each person may maintain only one personal account. Creating multiple accounts to evade bans, circumvent limits, or manipulate any feature is strictly prohibited and will result in permanent suspension of all associated accounts.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-4" icon={FileText} title="4. User Content & Conduct">
            <p><strong className="text-white/80">Ownership.</strong> You retain ownership of any content (text, photos, videos, audio, or other media) that you post on ChatMe ("User Content"). However, by submitting User Content, you grant ChatMe a non-exclusive, worldwide, royalty-free, sublicensable, and transferable license to use, reproduce, distribute, modify, publicly display, and create derivative works of your User Content solely for the purposes of operating, developing, and promoting the Service.</p>
            <p><strong className="text-white/80">License Scope.</strong> This license continues even after you delete your account or content, but only for content that has been shared with others and they have not deleted (e.g., reposts, comments on other users' posts).</p>
            <p><strong className="text-white/80">Representations.</strong> By posting User Content, you represent and warrant that:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>You own or have all necessary rights, licenses, and permissions to post the content.</Bullet>
              <Bullet>Your content does not infringe any third-party intellectual property, privacy, or other rights.</Bullet>
              <Bullet>Your content complies with these Terms and all applicable laws.</Bullet>
            </ul>
            <p><strong className="text-white/80">Content Standards.</strong> All User Content must comply with our Community Guidelines. ChatMe may, but is not obligated to, review, monitor, or remove User Content at any time without notice.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-5" icon={Ban} title="5. Prohibited Activities">
            <p>You agree not to engage in any of the following activities on ChatMe:</p>
            <ul className="space-y-2 mt-2">
              <Bullet><strong className="text-white/80">Illegal Content:</strong> Post, transmit, or share content that violates any applicable local, national, or international law or regulation.</Bullet>
              <Bullet><strong className="text-white/80">Harmful Content:</strong> Post content that promotes, glorifies, or facilitates violence, self-harm, suicide, eating disorders, or any activity dangerous to oneself or others.</Bullet>
              <Bullet><strong className="text-white/80">Harassment & Bullying:</strong> Harass, threaten, intimidate, stalk, or bully any person. This includes targeted harassment campaigns, doxxing (sharing private information without consent), and coordinated attacks.</Bullet>
              <Bullet><strong className="text-white/80">Hate Speech:</strong> Post content that dehumanizes or incites hatred against individuals or groups based on race, ethnicity, national origin, religion, gender, gender identity, sexual orientation, disability, or other protected characteristics.</Bullet>
              <Bullet><strong className="text-white/80">Sexual Content Involving Minors:</strong> Post, share, or solicit any sexually explicit content involving persons under 18 years of age (CSAM). Violations will be reported to the National Center for Missing & Exploited Children (NCMEC) and relevant law enforcement.</Bullet>
              <Bullet><strong className="text-white/80">Spam & Manipulation:</strong> Send unsolicited bulk messages, use automated bots without authorization, artificially inflate engagement metrics, or manipulate trending algorithms.</Bullet>
              <Bullet><strong className="text-white/80">Misinformation:</strong> Knowingly spread false information designed to deceive others in ways that could cause harm, including health misinformation, election interference, or coordinated inauthentic behavior.</Bullet>
              <Bullet><strong className="text-white/80">Impersonation:</strong> Impersonate any person, company, or entity, or falsely represent your affiliation with any person or organization.</Bullet>
              <Bullet><strong className="text-white/80">Unauthorized Access:</strong> Attempt to access, interfere with, damage, or disrupt any part of the Service or its infrastructure, including through hacking, phishing, or exploiting security vulnerabilities.</Bullet>
              <Bullet><strong className="text-white/80">Data Scraping:</strong> Use automated tools to scrape, extract, or collect data from the Service without express written permission from ChatMe.</Bullet>
              <Bullet><strong className="text-white/80">Commercial Exploitation:</strong> Sell, transfer, or license your account or any access to the Service for commercial gain without explicit authorization from ChatMe.</Bullet>
              <Bullet><strong className="text-white/80">Intellectual Property Infringement:</strong> Upload, post, or share content that infringes on copyrights, trademarks, patents, or other proprietary rights of any third party.</Bullet>
            </ul>
            <p className="mt-3 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-300/80 text-xs">
              Violations may result in immediate, permanent account termination, legal action, and reporting to relevant authorities. Zero tolerance is maintained for CSAM and content that endangers minors.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-6" icon={Shield} title="6. Intellectual Property Rights">
            <p><strong className="text-white/80">ChatMe's IP.</strong> The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of ChatMe Inc. and its licensors. This includes our name, logo, trademarks, service marks, trade dress, software, source code, APIs, and design.</p>
            <p>You may not use our intellectual property for any purpose without our express prior written consent, except as permitted under applicable law or these Terms.</p>
            <p><strong className="text-white/80">Feedback.</strong> If you provide ChatMe with any suggestions, ideas, feedback, or improvement requests ("Feedback"), you hereby assign to ChatMe all rights in such Feedback, and ChatMe is free to use it without compensation or attribution to you.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-7" icon={Lock} title="7. Privacy & Data Protection">
            <p>
              Your privacy is important to us. Our <a href="/privacy-policy" className="text-[#E91E63] underline underline-offset-2">Privacy Policy</a> explains how we collect, use, store, and share your personal information when you use ChatMe. By using the Service, you consent to our data practices as described in the Privacy Policy.
            </p>
            <p>Key highlights of our data practices include:</p>
            <ul className="space-y-2 mt-2">
              <Bullet>We collect information you provide (account details, profile data, content you post).</Bullet>
              <Bullet>We use cookies and similar tracking technologies to operate and improve the Service.</Bullet>
              <Bullet>We do not sell your personal information to third-party advertisers.</Bullet>
              <Bullet>You have the right to access, correct, export, or delete your personal data.</Bullet>
              <Bullet>We implement industry-standard security measures, though no system is completely secure.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-8" icon={AlertTriangle} title="8. DMCA & Copyright Policy">
            <p>ChatMe respects intellectual property rights and expects users to do the same. We will respond to valid notices of alleged copyright infringement in accordance with the Digital Millennium Copyright Act (DMCA).</p>
            <p><strong className="text-white/80">To submit a DMCA takedown notice, include:</strong></p>
            <ul className="space-y-2 mt-2">
              <Bullet>Identification of the copyrighted work(s) claimed to be infringed.</Bullet>
              <Bullet>Identification of the infringing material and its location on the Service.</Bullet>
              <Bullet>Your contact information (name, address, email, phone number).</Bullet>
              <Bullet>A statement that you have a good faith belief the use is not authorized by the copyright owner, its agent, or law.</Bullet>
              <Bullet>A statement, under penalty of perjury, that the information in your notice is accurate and that you are authorized to act on behalf of the copyright owner.</Bullet>
              <Bullet>Your physical or electronic signature.</Bullet>
            </ul>
            <p className="mt-2">Send DMCA notices to: <span className="text-[#E91E63]">dmca@chatme.app</span></p>
            <p><strong className="text-white/80">Repeat Infringers.</strong> ChatMe will terminate accounts of users who are determined to be repeat copyright infringers.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-9" icon={Globe} title="9. Third-Party Services & Links">
            <p>ChatMe may contain links to third-party websites, services, or content that are not owned or controlled by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party services.</p>
            <p>We do not endorse or assume any liability for any third-party content accessed through our Service. Your interactions with third-party services are governed by those services' own terms and privacy policies.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-10" icon={AlertTriangle} title="10. Disclaimers & Warranties">
            <p>
              THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, CHATME EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="space-y-2 mt-2">
              <Bullet>Implied warranties of merchantability, fitness for a particular purpose, and non-infringement.</Bullet>
              <Bullet>Warranties regarding the accuracy, reliability, or completeness of any content on the Service.</Bullet>
              <Bullet>Warranties that the Service will be uninterrupted, error-free, or free of viruses or other harmful components.</Bullet>
              <Bullet>Warranties that defects will be corrected, or that the Service or servers are free of viruses.</Bullet>
            </ul>
            <p className="mt-3">Some jurisdictions do not allow the exclusion of certain warranties, so some of the above exclusions may not apply to you.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-11" icon={Scale} title="11. Limitation of Liability">
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL CHATME INC., ITS DIRECTORS, OFFICERS, EMPLOYEES, AGENTS, SUPPLIERS, OR LICENSORS BE LIABLE FOR:
            </p>
            <ul className="space-y-2 mt-2">
              <Bullet>Any indirect, incidental, special, consequential, punitive, or exemplary damages.</Bullet>
              <Bullet>Loss of profits, revenues, data, goodwill, or other intangible losses.</Bullet>
              <Bullet>Damages arising from your use of or inability to use the Service.</Bullet>
              <Bullet>Damages arising from unauthorized access to or use of our servers or your personal information stored therein.</Bullet>
              <Bullet>Damages arising from content posted by any third party on the Service.</Bullet>
            </ul>
            <p className="mt-3">
              In jurisdictions that do not allow limitation of liability for consequential or incidental damages, ChatMe's liability shall be limited to the maximum extent permitted by law. In no event shall our total liability to you exceed the amount you paid to ChatMe in the twelve (12) months preceding the claim.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-12" icon={Shield} title="12. Indemnification">
            <p>
              You agree to indemnify, defend, and hold harmless ChatMe Inc. and its officers, directors, employees, agents, and successors from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising out of or relating to:
            </p>
            <ul className="space-y-2 mt-2">
              <Bullet>Your use of or access to the Service.</Bullet>
              <Bullet>Your violation of these Terms.</Bullet>
              <Bullet>Your User Content, including any infringement claims by third parties.</Bullet>
              <Bullet>Your violation of any applicable law or the rights of any third party.</Bullet>
            </ul>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-13" icon={Ban} title="13. Termination & Suspension">
            <p><strong className="text-white/80">By ChatMe.</strong> We may suspend or terminate your account and access to the Service at any time, with or without notice, for conduct that we determine, in our sole discretion, violates these Terms, is harmful to other users, ChatMe, or third parties, or for any other reason.</p>
            <p><strong className="text-white/80">By You.</strong> You may delete your account at any time from Settings → Account → Delete Account. Upon deletion, your profile will be removed, though some content may remain where others have interacted with it (e.g., comments on others' posts). We will retain certain data as required by law or for legitimate business purposes, as described in our Privacy Policy.</p>
            <p><strong className="text-white/80">Effect of Termination.</strong> Upon termination, all licenses granted to you will immediately cease. Sections that by their nature should survive termination (including Sections 6, 10, 11, 12, 14, and 15) will survive.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-14" icon={Scale} title="14. Governing Law & Jurisdiction">
            <p>
              These Terms and any disputes arising out of or related to them or the Service shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of laws provisions.
            </p>
            <p>
              Subject to Section 15 (Dispute Resolution), you consent to the exclusive jurisdiction of the state and federal courts located in San Francisco County, California, for the resolution of any disputes not subject to arbitration.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-15" icon={Scale} title="15. Dispute Resolution & Arbitration">
            <p><strong className="text-white/80">Informal Resolution.</strong> Before filing any legal claim, you agree to first attempt to resolve the dispute informally by contacting us at <span className="text-[#E91E63]">legal@chatme.app</span>. We will attempt to resolve the dispute informally within 30 days.</p>
            <p><strong className="text-white/80">Binding Arbitration.</strong> If informal resolution fails, both parties agree to resolve any dispute through binding individual arbitration administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules, except for claims that qualify for small claims court.</p>
            <p><strong className="text-white/80">Class Action Waiver.</strong> YOU AND CHATME AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR REPRESENTATIVE PROCEEDING.</p>
            <p><strong className="text-white/80">Exceptions.</strong> Either party may seek emergency injunctive or equitable relief from a court of competent jurisdiction to prevent irreparable harm pending arbitration.</p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-16" icon={FileText} title="16. Changes to These Terms">
            <p>
              We reserve the right to modify these Terms at any time. When we make material changes, we will:
            </p>
            <ul className="space-y-2 mt-2">
              <Bullet>Update the "Last Updated" date at the top of this page.</Bullet>
              <Bullet>Send a notification to your registered email address.</Bullet>
              <Bullet>Display a prominent notice within the app for at least 14 days.</Bullet>
            </ul>
            <p className="mt-3">
              For material changes, we may require you to affirmatively accept the updated Terms before continuing to use the Service. If you do not agree to the updated Terms, you must stop using the Service.
            </p>
          </Section>

          <div className="h-px bg-white/8" />

          <Section id="section-contact" icon={Mail} title="17. Contact Us">
            <p>If you have questions, concerns, or requests regarding these Terms, please contact us:</p>
            <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
              {[
                ["General inquiries", "hello@chatme.app"],
                ["Legal & Terms", "legal@chatme.app"],
                ["Privacy & Data", "privacy@chatme.app"],
                ["Security issues", "security@chatme.app"],
                ["DMCA notices", "dmca@chatme.app"],
              ].map(([label, email]) => (
                <div key={email} className="flex items-center gap-3">
                  <span className="text-white/40 text-xs w-36">{label}</span>
                  <span className="text-[#E91E63] text-xs font-medium">{email}</span>
                </div>
              ))}
              <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                <span className="text-white/40 text-xs w-36">Mailing address</span>
                <span className="text-white/60 text-xs">ChatMe Inc.<br />100 Mission Street, Suite 100<br />San Francisco, CA 94105<br />United States</span>
              </div>
            </div>
          </Section>

          {/* Footer */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
            <p className="text-white/30 text-xs leading-relaxed">
              By using ChatMe, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
            </p>
            <p className="text-white/20 text-xs mt-2">© {new Date().getFullYear()} ChatMe Inc. All rights reserved.</p>
          </div>

          <div className="pb-8" />
        </div>
      </div>
    </div>
  );
}
