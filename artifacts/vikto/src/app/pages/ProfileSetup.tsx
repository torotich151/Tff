import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router";
import {
  Camera, ChevronRight, ChevronLeft, User, Phone, MapPin, Globe, FileText, Check, Eye, Search, X
} from "lucide-react";

const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Argentina","Armenia","Australia","Austria","Azerbaijan",
  "Bangladesh","Belarus","Belgium","Bolivia","Brazil","Bulgaria","Cambodia","Canada","Chile",
  "China","Colombia","Croatia","Cuba","Czech Republic","Denmark","Ecuador","Egypt","Estonia",
  "Ethiopia","Finland","France","Georgia","Germany","Ghana","Greece","Guatemala","Honduras",
  "Hungary","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan",
  "Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyzstan","Latvia","Lebanon","Libya","Lithuania",
  "Luxembourg","Malaysia","Mexico","Moldova","Mongolia","Morocco","Myanmar","Nepal","Netherlands",
  "New Zealand","Nicaragua","Nigeria","Norway","Pakistan","Palestine","Panama","Paraguay","Peru",
  "Philippines","Poland","Portugal","Qatar","Romania","Russia","Saudi Arabia","Senegal","Serbia",
  "Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea","Spain","Sri Lanka",
  "Sudan","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Tunisia",
  "Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates","United Kingdom",
  "United States","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zimbabwe",
];

function genUsername(email: string) {
  return email.split("@")[0].toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 20);
}

// Returns true if the string contains any emoji character
function containsEmoji(str: string): boolean {
  return /\p{Extended_Pictographic}/u.test(str);
}

// Strips all emoji characters from a string
function stripEmoji(str: string): string {
  return str.replace(/\p{Extended_Pictographic}/gu, "");
}

type Step = 1 | 2 | 3 | 4;

const STEPS = [
  { label: "Photo", icon: Camera },
  { label: "Profile", icon: User },
  { label: "Details", icon: MapPin },
  { label: "Preview", icon: Eye },
];

export function ProfileSetup() {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>(1);

  const storedEmail = "user@example.com"; // would come from auth context

  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [nameEmojiError, setNameEmojiError] = useState(false);
  const [username, setUsername] = useState(genUsername(storedEmail));
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [countrySearch, setCountrySearch] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const [location, setLocation] = useState("");

  const filteredCountries = countrySearch.length > 0
    ? COUNTRIES.filter((c) => c.toLowerCase().includes(countrySearch.toLowerCase()))
    : COUNTRIES;

  const handlePhoto = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const canNext = () => {
    if (step === 1) return true;
    if (step === 2) return name.trim().length > 0;
    if (step === 3) return true;
    return true;
  };

  const next = () => { if (step < 4) setStep((s) => (s + 1) as Step); };
  const back = () => { if (step > 1) setStep((s) => (s - 1) as Step); };

  const Divider = ({ label }: { label: string }) => (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-white/10" />
      <span className="text-white/30 text-xs">{label}</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>
  );

  const InputField = ({
    label, icon: Icon, value, onChange, placeholder, type = "text", optional = false,
    maxLength, rightLabel,
  }: {
    label: string; icon: React.ElementType; value: string; onChange: (v: string) => void;
    placeholder: string; type?: string; optional?: boolean; maxLength?: number; rightLabel?: string;
  }) => (
    <div>
      <div className="flex justify-between mb-1.5">
        <label className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</label>
        {optional && <span className="text-white/25 text-xs">Optional</span>}
        {rightLabel && <span className="text-white/25 text-xs">{rightLabel}</span>}
      </div>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 16, height: 16 }} />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />
      </div>
    </div>
  );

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
      <div className="absolute w-64 h-64 rounded-full bg-pink-600/10 blur-3xl -top-20 -right-16 pointer-events-none" />

      {/* Header */}
      <div className="px-5 pt-5 pb-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={back}
            disabled={step === 1}
            className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center disabled:opacity-30 transition-all hover:bg-white/20"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-white font-semibold text-sm">Set up your profile</span>
            <span className="text-white/40 text-xs">Step {step} of 4</span>
          </div>
          {step < 4 ? (
            <button onClick={() => navigate("/suggested")} className="text-white/40 text-xs hover:text-white/60 transition-colors">
              Skip
            </button>
          ) : (
            <div className="w-9" />
          )}
        </div>

        {/* Step indicators */}
        <div className="flex gap-2">
          {STEPS.map((s, i) => {
            const n = (i + 1) as Step;
            const done = n < step;
            const active = n === step;
            return (
              <div key={s.label} className="flex-1 flex flex-col items-center gap-1">
                <div className={`h-1 w-full rounded-full transition-all duration-500 ${done || active ? "bg-gradient-to-r from-[#E91E63] to-[#FF5722]" : "bg-white/15"}`} />
                <span className={`text-xs transition-colors ${active ? "text-[#E91E63] font-semibold" : done ? "text-white/50" : "text-white/25"}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="max-w-sm mx-auto">

          {/* ── STEP 1: Photo ── */}
          {step === 1 && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <h2 className="text-white text-xl font-bold mb-1">Add your photo</h2>
              <p className="text-white/40 text-sm mb-6">Help people recognize you with a profile photo</p>

              <div className="flex flex-col items-center gap-5">
                <div className="relative">
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="w-36 h-36 rounded-full border-4 border-dashed border-white/20 overflow-hidden flex items-center justify-center cursor-pointer hover:border-[#E91E63]/60 transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    {photo ? (
                      <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Camera className="w-10 h-10 text-white/30" />
                        <span className="text-white/30 text-xs text-center">Tap to upload</span>
                      </div>
                    )}
                  </div>
                  {photo && (
                    <button
                      onClick={() => setPhoto(null)}
                      className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-red-500 border-2 border-gray-900 flex items-center justify-center shadow-lg"
                    >
                      <X className="w-3.5 h-3.5 text-white" />
                    </button>
                  )}
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#E91E63] to-[#FF5722] flex items-center justify-center shadow-lg cursor-pointer border-2 border-gray-900"
                  >
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </div>

                <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />

                <div className="flex gap-3 w-full">
                  {["gradient-to-r from-pink-500 to-rose-500", "gradient-to-r from-violet-500 to-purple-600", "gradient-to-r from-blue-500 to-cyan-500", "gradient-to-r from-green-500 to-emerald-500"].map((grad, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        const colors = [["#E91E63","#FF5722"],["#7C3AED","#9333EA"],["#3B82F6","#06B6D4"],["#10B981","#059669"]];
                        const canvas = document.createElement("canvas");
                        canvas.width = 200; canvas.height = 200;
                        const ctx = canvas.getContext("2d")!;
                        const grd = ctx.createLinearGradient(0, 0, 200, 200);
                        grd.addColorStop(0, colors[i][0]); grd.addColorStop(1, colors[i][1]);
                        ctx.fillStyle = grd; ctx.fillRect(0, 0, 200, 200);
                        ctx.fillStyle = "white"; ctx.font = "bold 80px sans-serif";
                        ctx.textAlign = "center"; ctx.textBaseline = "middle";
                        ctx.fillText((name[0] || "U").toUpperCase(), 100, 100);
                        setPhoto(canvas.toDataURL());
                      }}
                      className={`flex-1 h-10 rounded-xl bg-${grad} opacity-80 hover:opacity-100 transition-opacity shadow-md`}
                      style={{ background: `linear-gradient(135deg, ${["#E91E63,#FF5722","#7C3AED,#9333EA","#3B82F6,#06B6D4","#10B981,#059669"][i]})` }}
                    />
                  ))}
                </div>
                <p className="text-white/30 text-xs text-center">Or pick a color avatar above</p>
              </div>
            </div>
          )}

          {/* ── STEP 2: Name / Username / Bio ── */}
          {step === 2 && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4">
              <div>
                <h2 className="text-white text-xl font-bold mb-1">Your profile</h2>
                <p className="text-white/40 text-sm mb-5">Tell the world who you are</p>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">Full name</label>
                  <span className="text-white/25 text-xs">{name.length}/50</span>
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 16, height: 16 }} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      const raw = e.target.value.slice(0, 50);
                      if (containsEmoji(raw)) {
                        setNameEmojiError(true);
                        setName(stripEmoji(raw).slice(0, 50));
                      } else {
                        setNameEmojiError(false);
                        setName(raw);
                      }
                    }}
                    placeholder="Your display name"
                    maxLength={50}
                    className={`w-full border text-white placeholder:text-white/25 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all ${nameEmojiError ? "border-red-400/60 focus:ring-red-400/40" : "border-white/15 focus:ring-[#E91E63]/70"}`}
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
                {nameEmojiError && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <span>⚠</span> Emojis are not allowed in display names
                  </p>
                )}
              </div>

              <div>
                <label className="text-white/50 text-xs font-medium uppercase tracking-wide mb-1.5 block">Username</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">@</span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30))}
                    placeholder="username"
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
                <p className="text-white/25 text-xs mt-1.5 pl-1">Auto-generated from your email · editable</p>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">Bio</label>
                  <div className="flex items-center gap-2">
                    <span className="text-white/25 text-xs">Optional</span>
                    <span className="text-white/25 text-xs">{bio.length}/150</span>
                  </div>
                </div>
                <div className="relative">
                  <FileText className="absolute left-4 top-3.5 text-white/30" style={{ width: 16, height: 16 }} />
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value.slice(0, 150))}
                    placeholder="Write a short bio about yourself…"
                    rows={3}
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all resize-none"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: Contact / Location ── */}
          {step === 3 && (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4">
              <div>
                <h2 className="text-white text-xl font-bold mb-1">More about you</h2>
                <p className="text-white/40 text-sm mb-5">All fields here are optional</p>
              </div>

              {/* Phone */}
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">Phone number</label>
                  <span className="text-white/25 text-xs">Optional</span>
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 16, height: 16 }} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
              </div>

              {/* Country */}
              <div className="relative">
                <div className="flex justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">Country</label>
                  <span className="text-white/25 text-xs">Optional</span>
                </div>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 z-10" style={{ width: 16, height: 16 }} />
                  <input
                    type="text"
                    value={countryOpen ? countrySearch : country}
                    onChange={(e) => { setCountrySearch(e.target.value); setCountryOpen(true); setCountry(""); }}
                    onFocus={() => { setCountryOpen(true); setCountrySearch(""); }}
                    placeholder="Search your country…"
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                  {country && !countryOpen && (
                    <button onClick={() => { setCountry(""); setCountrySearch(""); setCountryOpen(true); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                      <X style={{ width: 15, height: 15 }} />
                    </button>
                  )}
                  {!country && !countryOpen && (
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 15, height: 15 }} />
                  )}
                </div>

                {countryOpen && (
                  <div
                    className="absolute z-50 mt-2 w-full rounded-2xl border border-white/20 overflow-hidden shadow-2xl"
                    style={{ background: "rgba(30,20,60,0.95)", backdropFilter: "blur(20px)", maxHeight: 200 }}
                  >
                    <div className="overflow-y-auto" style={{ maxHeight: 200 }}>
                      {filteredCountries.length === 0 ? (
                        <div className="px-4 py-3 text-white/30 text-sm text-center">No countries found</div>
                      ) : filteredCountries.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => { setCountry(c); setCountryOpen(false); setCountrySearch(""); }}
                          className="w-full text-left px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors flex items-center gap-3"
                        >
                          <Globe style={{ width: 14, height: 14, opacity: 0.4 }} />
                          {c}
                          {country === c && <Check style={{ width: 14, height: 14 }} className="ml-auto text-[#E91E63]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Backdrop to close dropdown */}
              {countryOpen && (
                <div className="fixed inset-0 z-40" onClick={() => { setCountryOpen(false); if (!country) setCountrySearch(""); }} />
              )}

              {/* Location / City */}
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="text-white/50 text-xs font-medium uppercase tracking-wide">City / Location</label>
                  <span className="text-white/25 text-xs">Optional</span>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" style={{ width: 16, height: 16 }} />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. New York, NY"
                    className="w-full border border-white/15 text-white placeholder:text-white/25 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]/70 transition-all"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 4: Preview ── */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
                <h2 className="text-white text-xl font-bold mb-1">Looking great! ✨</h2>
                <p className="text-white/40 text-sm mb-6">Here's how your profile will look</p>

                {/* Profile card preview */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white/20 flex items-center justify-center"
                      style={{ background: photo ? undefined : "linear-gradient(135deg,#E91E63,#FF5722)" }}>
                      {photo ? (
                        <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-white text-3xl font-bold">{(name[0] || "U").toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-bold text-lg leading-tight truncate">{name || "Your Name"}</h3>
                      <p className="text-white/50 text-sm mb-2">@{username}</p>
                      {bio && <p className="text-white/60 text-sm leading-relaxed mb-2">{bio}</p>}
                      <div className="flex flex-wrap gap-2">
                        {location && (
                          <span className="flex items-center gap-1 text-white/40 text-xs">
                            <MapPin style={{ width: 11, height: 11 }} /> {location}
                          </span>
                        )}
                        {country && (
                          <span className="flex items-center gap-1 text-white/40 text-xs">
                            <Globe style={{ width: 11, height: 11 }} /> {country}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-6 mt-4 pt-4 border-t border-white/10">
                    {[["0", "Posts"], ["0", "Followers"], ["0", "Following"]].map(([n, l]) => (
                      <div key={l} className="text-center">
                        <div className="text-white font-bold">{n}</div>
                        <div className="text-white/40 text-xs">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary of filled fields */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                {[
                  { icon: Camera, label: "Photo", value: photo ? "Added ✓" : "Not added" },
                  { icon: User, label: "Name", value: name || "—" },
                  { icon: User, label: "Username", value: `@${username}` },
                  { icon: FileText, label: "Bio", value: bio || "—" },
                  { icon: Phone, label: "Phone", value: phone || "Not added" },
                  { icon: Globe, label: "Country", value: country || "Not added" },
                  { icon: MapPin, label: "Location", value: location || "Not added" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 text-sm">
                    <Icon className="text-white/30 flex-shrink-0" style={{ width: 14, height: 14 }} />
                    <span className="text-white/40 w-20 flex-shrink-0">{label}</span>
                    <span className={`text-sm truncate ${value.includes("Not added") || value === "—" ? "text-white/25" : "text-white/70"}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation button */}
          <div className="mt-5">
            {step < 4 ? (
              <button
                onClick={next}
                disabled={!canNext()}
                className="w-full py-4 rounded-xl font-bold text-sm text-white disabled:opacity-40 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg,#E91E63,#FF5722)",
                  boxShadow: canNext() ? "0 6px 24px rgba(233,30,99,0.4)" : "none",
                }}
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => navigate("/suggested")}
                className="w-full py-4 rounded-xl font-bold text-sm text-white active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg,#E91E63,#FF5722)", boxShadow: "0 6px 24px rgba(233,30,99,0.4)" }}
              >
                <Check className="w-4 h-4" /> Complete Profile Setup
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
