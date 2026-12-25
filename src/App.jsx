import React, { useState } from 'react';
import {
  ShieldCheck, UserCheck, Star, MapPin, Wallet,
  HeartHandshake, AlertTriangle, CheckCircle2, Globe,
  Search, Clock, Sparkles, Award, Users, ClipboardCheck,
  LayoutDashboard, Briefcase, X, ArrowRight, LogOut
} from 'lucide-react';

const INITIAL_WORKERS = [
  { id: 1, name: "Sunita Devi", initials: "SD", avatarBg: "bg-teal-600", trade: "Cook", rate: 450, distance: "0.8 km", rating: 4.9, level: 2, rwaVouched: true, matchScore: 94, jobsValue: 18500, completedJobs: 42 },
  { id: 2, name: "Rajesh Kumar", initials: "RK", avatarBg: "bg-blue-600", trade: "Electrician", rate: 600, distance: "1.4 km", rating: 4.7, level: 1, rwaVouched: false, matchScore: 86, jobsValue: 4200, completedJobs: 7 },
  { id: 3, name: "Meena Sharma", initials: "MS", avatarBg: "bg-emerald-600", trade: "Cleaner", rate: 350, distance: "0.5 km", rating: 4.8, level: 3, rwaVouched: true, matchScore: 96, jobsValue: 26400, completedJobs: 68 },
  { id: 4, name: "Vikram Yadav", initials: "VY", avatarBg: "bg-amber-600", trade: "Plumber", rate: 500, distance: "1.9 km", rating: 4.6, level: 2, rwaVouched: true, matchScore: 89, jobsValue: 11200, completedJobs: 23 },
  { id: 5, name: "Amit Verma", initials: "AV", avatarBg: "bg-indigo-600", trade: "Electrician", rate: 550, distance: "2.1 km", rating: 4.8, level: 2, rwaVouched: true, matchScore: 91, jobsValue: 14800, completedJobs: 29 },
  { id: 6, name: "Suresh Pal", initials: "SP", avatarBg: "bg-cyan-600", trade: "Plumber", rate: 450, distance: "1.2 km", rating: 4.7, level: 3, rwaVouched: true, matchScore: 93, jobsValue: 21500, completedJobs: 51 },
  { id: 7, name: "Ramesh Vishwakarma", initials: "RV", avatarBg: "bg-orange-600", trade: "Carpenter", rate: 550, distance: "1.6 km", rating: 4.8, level: 2, rwaVouched: true, matchScore: 92, jobsValue: 15900, completedJobs: 31 },
  { id: 8, name: "Deepak Singh", initials: "DS", avatarBg: "bg-sky-600", trade: "AC & Appliance", rate: 650, distance: "2.3 km", rating: 4.9, level: 3, rwaVouched: true, matchScore: 95, jobsValue: 29100, completedJobs: 54 },
  { id: 9, name: "Kavita Nair", initials: "KN", avatarBg: "bg-rose-600", trade: "Elder Care", rate: 700, distance: "1.1 km", rating: 4.9, level: 3, rwaVouched: true, matchScore: 97, jobsValue: 32400, completedJobs: 46 },
  { id: 10, name: "Harish Mali", initials: "HM", avatarBg: "bg-lime-600", trade: "Gardener", rate: 400, distance: "0.9 km", rating: 4.6, level: 1, rwaVouched: true, matchScore: 88, jobsValue: 6800, completedJobs: 15 }
];

const TRADES = [
  "All",
  "Cook",
  "Electrician",
  "Cleaner",
  "Plumber",
  "Carpenter",
  "AC & Appliance",
  "Elder Care",
  "Gardener"
];

const CATEGORY_META = {
  Cook: { emoji: "🍳", label: "Cooks & Kitchen Help" },
  Electrician: { emoji: "⚡", label: "Electricians" },
  Cleaner: { emoji: "🧹", label: "Home Cleaners" },
  Plumber: { emoji: "🔧", label: "Plumbers" },
  Carpenter: { emoji: "🪚", label: "Carpenters" },
  "AC & Appliance": { emoji: "❄️", label: "AC & Appliance Repair" },
  "Elder Care": { emoji: "👵", label: "Elder Care & Attendants" },
  Gardener: { emoji: "🌿", label: "Gardeners (Mali)" }
};

const TIME_SLOTS = ["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM"];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [selectedLoginRole, setSelectedLoginRole] = useState('customer');

  const [role, setRole] = useState('customer'); // customer | worker | assessor | admin
  const [lang, setLang] = useState('en'); // en | hi
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('All');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [welfarePool, setWelfarePool] = useState(12450);
  const [totalCoopValue, setTotalCoopValue] = useState(185000);
  const [recentBookings, setRecentBookings] = useState([]);
  const [toast, setToast] = useState('');

  // Assessor checklist state
  const [checklist, setChecklist] = useState({
    quality: 8,
    accuracy: 9,
    safety: 9,
    completion: 8
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Transparent 3-way split (92% worker, 4% platform, 4% welfare pool)
  const handleConfirmBooking = (worker) => {
    const total = worker.rate;
    const welfareCut = Math.round(total * 0.04);

    setWelfarePool((prev) => prev + welfareCut);
    setTotalCoopValue((prev) => prev + total);
    setWorkers((prev) =>
      prev.map((w) =>
        w.id === worker.id
          ? { ...w, jobsValue: w.jobsValue + total, completedJobs: w.completedJobs + 1 }
          : w
      )
    );
    setRecentBookings((prev) => [
      { id: Date.now(), name: worker.name, trade: worker.trade, rate: total, slot: selectedSlot },
      ...prev.slice(0, 3)
    ]);
    setSelectedWorker(null);
    showToast(`Booked ${worker.name} for ${selectedSlot}! ₹${welfareCut} added to Welfare Pool.`);
  };

  const handlePassAssessment = (workerId) => {
    const avgScore =
      (checklist.quality + checklist.accuracy + checklist.safety + checklist.completion) / 4;
    if (avgScore >= 7) {
      setWorkers((prev) =>
        prev.map((w) => (w.id === workerId ? { ...w, level: 2, matchScore: Math.min(99, w.matchScore + 6) } : w))
      );
      showToast(`Passed (${avgScore.toFixed(1)}/10)! Upgraded to L2 Verified.`);
    } else {
      showToast(`Score ${avgScore.toFixed(1)}/10 is below threshold (7.0).`);
    }
  };

  const renderBadge = (level) => {
    if (level === 3) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3 h-3" /> L3 Trusted Pro
        </span>
      );
    }
    if (level === 2) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 border border-blue-200">
          <UserCheck className="w-3 h-3" /> L2 Verified
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
        L1 Registered
      </span>
    );
  };

  const filteredWorkers = workers
    .filter((w) => selectedTrade === 'All' || w.trade === selectedTrade)
    .filter(
      (w) =>
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.trade.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.matchScore - a.matchScore);

  const groupedWorkers = filteredWorkers.reduce((acc, worker) => {
    if (!acc[worker.trade]) acc[worker.trade] = [];
    acc[worker.trade].push(worker);
    return acc;
  }, {});

  const activeWorker = workers[0];
  const estimatedDividend = Math.round((activeWorker.jobsValue / totalCoopValue) * (welfarePool * 0.5));
  const avgChecklistScore = (
    (checklist.quality + checklist.accuracy + checklist.safety + checklist.completion) / 4
  ).toFixed(1);

  // 1. LOGIN GATE SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-800 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 space-y-5">
          {/* Brand Header */}
          <div className="text-center space-y-1">
            <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Sparkles className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">SaathiSeva</h1>
            <p className="text-xs text-slate-500">
              {lang === 'en' ? 'Worker-Owned Home Services Platform' : 'कामगार-स्वामित्व गृह सेवा मंच'}
            </p>
          </div>

          {/* Role Picker */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700">Continue as</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'customer', label: 'Customer', icon: Users },
                { id: 'worker', label: 'Worker', icon: Briefcase },
                { id: 'assessor', label: 'Assessor', icon: ClipboardCheck },
                { id: 'admin', label: 'Co-op Admin', icon: LayoutDashboard }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedLoginRole(id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold transition ${
                    selectedLoginRole === id
                      ? 'bg-teal-50 border-teal-600 text-teal-800 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-teal-300'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Phone / Email Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRole(selectedLoginRole);
              setIsLoggedIn(true);
              showToast(`Welcome to SaathiSeva as ${selectedLoginRole}!`);
            }}
            className="space-y-3"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number or Email
              </label>
              <input
                type="text"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                placeholder="e.g. 98765 43210 or name@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-700 hover:bg-teal-800 active:scale-95 text-white font-bold py-3 rounded-xl text-sm shadow-md transition"
            >
              Sign In & Continue
            </button>
          </form>

          {/* Language Toggle */}
          <div className="pt-2 border-t border-slate-100 flex justify-center">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-teal-700"
            >
              <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. MAIN APP VIEW
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-teal-50/40 to-slate-200 flex justify-center">
      {/* Mobile-first App Frame */}
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl flex flex-col relative">

        {/* Top Header */}
        <header className="bg-gradient-to-r from-teal-800 to-teal-600 text-white p-4 pb-5 rounded-b-3xl shadow-md sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <h1 className="text-xl font-extrabold tracking-tight">SaathiSeva</h1>
              </div>
              <p className="text-xs text-teal-100 mt-0.5">
                {lang === 'en' ? 'Worker-Owned Home Services' : 'कामगार-स्वामित्व गृह सेवाएं'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-2.5 py-1.5 rounded-full text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-2.5 py-1.5 rounded-full text-xs font-semibold transition"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Search bar only in Customer view */}
          {role === 'customer' && (
            <div className="mt-3 relative">
              <Search className="w-4 h-4 text-teal-200 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search cook, electrician, plumber...' : 'कुक, इलेक्ट्रीशियन या प्लंबर खोजें...'}
                className="w-full bg-white/15 placeholder-teal-100/80 text-white text-sm pl-9 pr-3 py-2 rounded-xl border border-white/20 focus:outline-none focus:bg-white/25 transition"
              />
            </div>
          )}
        </header>

        {/* Floating Toast Notification */}
        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50 p-3 bg-slate-900 text-white text-xs font-medium rounded-2xl flex items-center gap-2 shadow-xl border border-white/10">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Main Content */}
        <main className="p-4 pb-24 flex-1 space-y-4">

          {/* CUSTOMER VIEW */}
          {role === 'customer' && (
            <>
              <div className="bg-white border border-teal-100 rounded-2xl p-3.5 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-teal-50 rounded-xl text-teal-700 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    {lang === 'en' ? 'AI-Matched Verified Help' : 'AI-मिलान सत्यापित सहायक'}
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    {lang === 'en'
                      ? 'Ranked by proximity, skill level, rating & fair work distribution.'
                      : 'दूरी, कौशल स्तर, रेटिंग और समान काम वितरण के आधार पर रैंक किया गया।'}
                  </p>
                </div>
              </div>

              {/* Category Filter Chips */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {TRADES.map((trade) => (
                  <button
                    key={trade}
                    onClick={() => setSelectedTrade(trade)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border ${
                      selectedTrade === trade
                        ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    {trade !== 'All' && CATEGORY_META[trade] ? `${CATEGORY_META[trade].emoji} ` : ''}
                    {trade}
                  </button>
                ))}
              </div>

              {/* Grouped Worker Sections by Category */}
              <div className="space-y-5">
                {Object.entries(groupedWorkers).map(([trade, list]) => (
                  <section key={trade} className="space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                        <span>{CATEGORY_META[trade]?.emoji}</span>
                        <span>{CATEGORY_META[trade]?.label || trade}</span>
                      </h3>
                      <span className="text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-full">
                        {list.length} available
                      </span>
                    </div>

                    <div className="space-y-3">
                      {list.map((worker) => (
                        <div
                          key={worker.id}
                          className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition space-y-3"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-12 h-12 rounded-2xl ${worker.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0`}
                            >
                              {worker.initials}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <h4 className="font-bold text-slate-900 truncate">{worker.name}</h4>
                                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                                    <span>{worker.trade}</span>
                                    <span>•</span>
                                    <span className="inline-flex items-center gap-0.5">
                                      <MapPin className="w-3 h-3 text-teal-600" /> {worker.distance}
                                    </span>
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <p className="font-extrabold text-teal-700 text-base">₹{worker.rate}</p>
                                  <p className="text-[10px] text-slate-400">per visit</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {renderBadge(worker.level)}
                            {worker.rwaVouched && (
                              <span className="inline-flex items-center gap-1 text-[11px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full font-semibold">
                                <Award className="w-3 h-3" /> RWA Vouched
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-xs text-slate-700 ml-auto font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {worker.rating}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 pt-2.5 border-t border-slate-100">
                            <div className="flex-1">
                              <div className="flex justify-between text-[11px] mb-1">
                                <span className="text-slate-500 font-medium">Match Score</span>
                                <span className="font-bold text-teal-700">{worker.matchScore}%</span>
                              </div>
                              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                                  style={{ width: `${worker.matchScore}%` }}
                                />
                              </div>
                            </div>
                            <button
                              onClick={() => setSelectedWorker(worker)}
                              className="bg-teal-700 hover:bg-teal-800 active:scale-95 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1 shadow-sm transition shrink-0"
                            >
                              {lang === 'en' ? 'Book Now' : 'बुक करें'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}

                {filteredWorkers.length === 0 && (
                  <div className="text-center py-8 text-sm text-slate-500 bg-white rounded-2xl border border-dashed">
                    No matching workers found.
                  </div>
                )}
              </div>
            </>
          )}

          {/* WORKER DASHBOARD */}
          {role === 'worker' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl ${activeWorker.avatarBg} text-white font-bold flex items-center justify-center`}>
                  {activeWorker.initials}
                </div>
                <div className="flex-1">
                  <h2 className="text-base font-bold text-slate-900">{activeWorker.name}</h2>
                  <p className="text-xs text-slate-500">{activeWorker.trade} • Co-op Member</p>
                </div>
                {renderBadge(activeWorker.level)}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Wallet className="w-3.5 h-3.5 text-teal-600" /> Total Earnings
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1.5">
                    ₹{activeWorker.jobsValue.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-medium">
                    <HeartHandshake className="w-3.5 h-3.5" /> Est. Dividend
                  </div>
                  <p className="text-2xl font-extrabold text-emerald-800 mt-1.5">
                    ₹{estimatedDividend.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900">Portable Work Passport</h3>
                  <span className="text-xs font-bold text-teal-700">{activeWorker.completedJobs}/50 jobs</span>
                </div>
                <p className="text-xs text-slate-500">
                  {activeWorker.completedJobs} verified jobs completed with a {activeWorker.rating}★ rating.
                </p>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-teal-600 to-emerald-500 h-full rounded-full transition-all"
                    style={{ width: `${Math.min(100, (activeWorker.completedJobs / 50) * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  {Math.max(0, 50 - activeWorker.completedJobs)} more jobs to unlock Level 3 Trusted Pro badge.
                </p>
              </div>

              <button
                onClick={() => showToast('SOS Alert sent with live location to emergency contact.')}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold py-3.5 rounded-2xl text-sm shadow-md transition"
              >
                <AlertTriangle className="w-4 h-4" /> One-Tap Safety SOS
              </button>
            </div>
          )}

          {/* ASSESSOR CHECKLIST VIEW */}
          {role === 'assessor' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5">
                <h2 className="text-sm font-bold text-blue-900">ITI / Partner Practical Assessment</h2>
                <p className="text-xs text-blue-700 mt-0.5">
                  Score trade checklist to upgrade Level 1 workers to Level 2 Verified.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-10 h-10 rounded-xl ${workers[1].avatarBg} text-white font-bold flex items-center justify-center text-xs`}>
                      {workers[1].initials}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{workers[1].name}</h3>
                      <p className="text-xs text-slate-500">{workers[1].trade}</p>
                    </div>
                  </div>
                  {renderBadge(workers[1].level)}
                </div>

                {Object.keys(checklist).map((key) => (
                  <div key={key} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="capitalize font-semibold text-slate-700">{key} Score</span>
                      <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                        {checklist[key]}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={checklist[key]}
                      onChange={(e) => setChecklist({ ...checklist, [key]: Number(e.target.value) })}
                      className="w-full accent-teal-700 cursor-pointer"
                    />
                  </div>
                ))}

                <div className="bg-slate-50 rounded-xl p-3 flex justify-between items-center text-xs">
                  <span className="text-slate-600 font-medium">Average Score (Pass: 7.0+)</span>
                  <span className={`font-extrabold text-sm ${avgChecklistScore >= 7 ? 'text-emerald-700' : 'text-red-600'}`}>
                    {avgChecklistScore} / 10
                  </span>
                </div>

                <button
                  onClick={() => handlePassAssessment(workers[1].id)}
                  className="w-full bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition"
                >
                  Submit & Issue L2 Badge
                </button>
              </div>
            </div>
          )}

          {/* ADMIN CO-OP DASHBOARD */}
          {role === 'admin' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900">Cooperative Overview</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-teal-700 to-teal-800 text-white rounded-2xl p-4 shadow-md">
                  <p className="text-xs text-teal-100">Welfare Pool</p>
                  <p className="text-2xl font-extrabold mt-1">₹{welfarePool.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-4 shadow-md">
                  <p className="text-xs text-slate-300">Total Jobs Value</p>
                  <p className="text-2xl font-extrabold mt-1">₹{totalCoopValue.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-800 text-sm mb-1">Transparent 3-Way Split</p>
                <div className="w-full h-3 rounded-full overflow-hidden flex">
                  <div className="bg-emerald-500 h-full" style={{ width: '92%' }} />
                  <div className="bg-slate-400 h-full" style={{ width: '4%' }} />
                  <div className="bg-teal-600 h-full" style={{ width: '4%' }} />
                </div>
                <div className="flex justify-between pt-1">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> 92% Worker</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-400" /> 4% Platform</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-600" /> 4% Welfare</span>
                </div>
                <p className="pt-2 border-t border-slate-100">
                  <strong>Active Members:</strong> {workers.length} verified/registered workers
                </p>
              </div>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
                  <h3 className="text-sm font-bold text-slate-800">Recent Live Bookings</h3>
                  {recentBookings.map((b) => (
                    <div key={b.id} className="flex justify-between items-center text-xs py-1.5 border-b last:border-0 border-slate-100">
                      <div>
                        <p className="font-semibold text-slate-800">{b.name} ({b.trade})</p>
                        <p className="text-slate-400">{b.slot}</p>
                      </div>
                      <span className="font-bold text-teal-700">₹{b.rate}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Sticky Bottom Navigation Bar */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 grid grid-cols-4 gap-1 z-30">
          {[
            { id: 'customer', label: 'Explore', icon: Users },
            { id: 'worker', label: 'Worker', icon: Briefcase },
            { id: 'assessor', label: 'Assess', icon: ClipboardCheck },
            { id: 'admin', label: 'Co-op', icon: LayoutDashboard }
          ].map(({ id, label, icon: Icon }) => {
            const active = role === id;
            return (
              <button
                key={id}
                onClick={() => setRole(id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                  active ? 'text-teal-700 bg-teal-50' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold mt-0.5">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Transparent Payment Split Modal */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Confirm Booking</h3>
                  <p className="text-xs text-slate-500">
                    {selectedWorker.name} • {selectedWorker.trade}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-teal-600" /> Choose Time Slot
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition ${
                        selectedSlot === slot
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 space-y-2 text-xs">
                <p className="font-bold text-slate-800 mb-1">Transparent 3-Way Split</p>
                <div className="flex justify-between">
                  <span className="text-slate-600">Worker Take-Home (92%)</span>
                  <span className="font-bold text-emerald-700">₹{Math.round(selectedWorker.rate * 0.92)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Platform Cost (4%)</span>
                  <span className="font-medium text-slate-700">₹{Math.round(selectedWorker.rate * 0.04)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Worker Welfare Pool (4%)</span>
                  <span className="text-teal-700 font-bold">₹{Math.round(selectedWorker.rate * 0.04)}</span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Total (UPI Test Mode)</span>
                  <span>₹{selectedWorker.rate}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleConfirmBooking(selectedWorker)}
                  className="flex-1 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-md"
                >
                  Pay & Book ₹{selectedWorker.rate}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}