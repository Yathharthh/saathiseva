import React, { useState } from 'react';
import {
  ShieldCheck, UserCheck, Star, MapPin, Wallet,
  CheckCircle2, Globe, Search, Clock, CalendarDays,
  Award, Users, ClipboardCheck, LayoutDashboard,
  Briefcase, X, ArrowRight, LogOut, BadgeCheck,
  TrendingUp, AlertTriangle
} from 'lucide-react';

const INITIAL_WORKERS = [
  // Electricians (2)
  { id: 1, name: "Rajesh Kumar", initials: "RK", avatarBg: "bg-blue-600", trade: "Electrician", rate: 550, distance: "1.2 km", rating: 4.8, level: 1, itiId: "ITI-PENDING", matchScore: 86, jobsValue: 4200, completedJobs: 7 },
  { id: 2, name: "Amit Verma", initials: "AV", avatarBg: "bg-indigo-600", trade: "Electrician", rate: 600, distance: "1.8 km", rating: 4.9, level: 2, itiId: "ITI-UP-2024-8821", matchScore: 95, jobsValue: 18400, completedJobs: 31 },
  // Plumbers (2)
  { id: 3, name: "Suresh Pal", initials: "SP", avatarBg: "bg-cyan-600", trade: "Plumber", rate: 450, distance: "1.0 km", rating: 4.7, level: 3, itiId: "ITI-UP-2023-4109", matchScore: 94, jobsValue: 21500, completedJobs: 51 },
  { id: 4, name: "Vikram Yadav", initials: "VY", avatarBg: "bg-amber-600", trade: "Plumber", rate: 500, distance: "1.9 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-5532", matchScore: 89, jobsValue: 11200, completedJobs: 23 },
  // Cooks (2)
  { id: 5, name: "Sunita Devi", initials: "SD", avatarBg: "bg-teal-600", trade: "Cook", rate: 450, distance: "0.8 km", rating: 4.9, level: 2, itiId: "ITI-UP-2024-1190", matchScore: 96, jobsValue: 18500, completedJobs: 42 },
  { id: 6, name: "Pooja Gupta", initials: "PG", avatarBg: "bg-emerald-700", trade: "Cook", rate: 400, distance: "1.5 km", rating: 4.7, level: 2, itiId: "ITI-UP-2024-3012", matchScore: 90, jobsValue: 9600, completedJobs: 19 },
  // Cleaners (2 + 1 Team)
  { id: 7, name: "Meena Sharma", initials: "MS", avatarBg: "bg-emerald-600", trade: "Cleaner", rate: 350, distance: "0.5 km", rating: 4.8, level: 3, itiId: "ITI-UP-2023-2044", matchScore: 96, jobsValue: 26400, completedJobs: 68 },
  { id: 8, name: "Rekha Kumari", initials: "RK", avatarBg: "bg-lime-600", trade: "Cleaner", rate: 380, distance: "1.4 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-7741", matchScore: 88, jobsValue: 8100, completedJobs: 21 },
  {
    id: 17,
    name: "Meena & Rekha Deep Clean Crew",
    initials: "2H",
    avatarBg: "bg-teal-700",
    trade: "Cleaner",
    rate: 680,
    distance: "0.9 km",
    rating: 4.8,
    level: 3,
    itiId: "2x ITI Verified",
    isTeam: true,
    teamSize: 2,
    members: ["Meena Sharma", "Rekha Kumari"],
    matchScore: 95,
    jobsValue: 22400,
    completedJobs: 29
  },
  // Caregivers (2)
  { id: 9, name: "Kavita Nair", initials: "KN", avatarBg: "bg-rose-600", trade: "Caregiver", rate: 700, distance: "1.3 km", rating: 4.9, level: 3, itiId: "ITI-HC-2023-903", matchScore: 97, jobsValue: 32400, completedJobs: 46 },
  { id: 10, name: "Neha Rawat", initials: "NR", avatarBg: "bg-pink-600", trade: "Caregiver", rate: 650, distance: "2.0 km", rating: 4.8, level: 2, itiId: "ITI-HC-2024-412", matchScore: 91, jobsValue: 14900, completedJobs: 22 },
  // Carpenters (3 + 1 Team)
  {
    id: 16,
    name: "Sharma & Vishwakarma Team",
    initials: "2C",
    avatarBg: "bg-orange-700",
    trade: "Carpenter",
    rate: 1050,
    distance: "1.4 km",
    rating: 4.9,
    level: 3,
    itiId: "2x ITI Verified",
    isTeam: true,
    teamSize: 2,
    members: ["Ramesh Vishwakarma", "Manoj Sharma"],
    matchScore: 96,
    jobsValue: 41200,
    completedJobs: 38
  },
  { id: 11, name: "Ramesh Vishwakarma", initials: "RV", avatarBg: "bg-orange-600", trade: "Carpenter", rate: 550, distance: "1.6 km", rating: 4.8, level: 2, itiId: "ITI-UP-2024-6620", matchScore: 92, jobsValue: 15900, completedJobs: 31 },
  { id: 12, name: "Manoj Sharma", initials: "MS", avatarBg: "bg-amber-700", trade: "Carpenter", rate: 600, distance: "1.1 km", rating: 4.9, level: 3, itiId: "ITI-UP-2022-1984", matchScore: 95, jobsValue: 28400, completedJobs: 57 },
  { id: 13, name: "Dinesh Mistri", initials: "DM", avatarBg: "bg-yellow-600", trade: "Carpenter", rate: 500, distance: "2.4 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-8210", matchScore: 87, jobsValue: 9200, completedJobs: 18 },
  // AC & Appliance (2)
  { id: 14, name: "Deepak Singh", initials: "DS", avatarBg: "bg-sky-600", trade: "AC & Appliance", rate: 650, distance: "2.3 km", rating: 4.9, level: 3, itiId: "ITI-UP-2022-3318", matchScore: 95, jobsValue: 29100, completedJobs: 54 },
  { id: 15, name: "Arjun Chauhan", initials: "AC", avatarBg: "bg-blue-700", trade: "AC & Appliance", rate: 600, distance: "1.7 km", rating: 4.7, level: 2, itiId: "ITI-UP-2024-5109", matchScore: 90, jobsValue: 12800, completedJobs: 24 }
];

const TRADES = [
  "All",
  "Carpenter",
  "Electrician",
  "Plumber",
  "Cook",
  "Cleaner",
  "Caregiver",
  "AC & Appliance"
];

const CATEGORY_META = {
  Carpenter: { emoji: "🪚", label: "Carpenters" },
  Electrician: { emoji: "⚡", label: "Electricians" },
  Plumber: { emoji: "🔧", label: "Plumbers" },
  Cook: { emoji: "🍳", label: "Cooks & Kitchen Help" },
  Cleaner: { emoji: "🧹", label: "Home Cleaners" },
  Caregiver: { emoji: "👵", label: "Caregivers" },
  "AC & Appliance": { emoji: "❄️", label: "AC & Appliance Repair" }
};

const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:30 PM", "3:30 PM", "5:30 PM"];
const PLATFORM_FEE_RATE = 0.12; // 12% transparent commission, 88% direct to worker

// Generate next 5 upcoming dates dynamically
const getUpcomingDates = () => {
  const days = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const id = d.toISOString().split('T')[0];
    const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dateLabel = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    days.push({ id, dayName, dateLabel });
  }
  return days;
};

const UPCOMING_DATES = getUpcomingDates();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [selectedLoginRole, setSelectedLoginRole] = useState('customer');

  const [role, setRole] = useState('customer'); // customer | worker | assessor | admin
  const [lang, setLang] = useState('en'); // en | hi
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('All');
  const [onlyVerified, setOnlyVerified] = useState(false);

  // Booking & Pre-booking state
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [bookedSlots, setBookedSlots] = useState({
    [`2_${UPCOMING_DATES[0].id}_11:00 AM`]: true,
    [`11_${UPCOMING_DATES[0].id}_1:30 PM`]: true,
    [`5_${UPCOMING_DATES[1].id}_9:00 AM`]: true
  });

  const [totalCommission, setTotalCommission] = useState(24480);
  const [totalBookingValue, setTotalBookingValue] = useState(204000);
  const [recentBookings, setRecentBookings] = useState([]);
  const [toast, setToast] = useState('');

  // ITI Assessor checklist state
  const [checklist, setChecklist] = useState({
    skill: 8,
    safety: 9,
    accuracy: 8,
    professionalism: 9
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const isSlotBooked = (workerId, dateId, slot) => {
    return Boolean(bookedSlots[`${workerId}_${dateId}_${slot}`]);
  };

  const openBookingModal = (worker) => {
    const defaultDate = UPCOMING_DATES[0].id;
    const firstAvailable = TIME_SLOTS.find((s) => !isSlotBooked(worker.id, defaultDate, s)) || '';
    setSelectedWorker(worker);
    setSelectedDate(defaultDate);
    setSelectedSlot(firstAvailable);
  };

  const handleConfirmBooking = (worker) => {
    if (!selectedSlot) return;
    const total = worker.rate;
    const fee = Math.round(total * PLATFORM_FEE_RATE);
    const workerEarns = total - fee;
    const dateObj = UPCOMING_DATES.find((d) => d.id === selectedDate);
    const dateDisplay = dateObj ? `${dateObj.dayName}, ${dateObj.dateLabel}` : selectedDate;

    setBookedSlots((prev) => ({
      ...prev,
      [`${worker.id}_${selectedDate}_${selectedSlot}`]: true
    }));
    setTotalCommission((prev) => prev + fee);
    setTotalBookingValue((prev) => prev + total);
    setWorkers((prev) =>
      prev.map((w) =>
        w.id === worker.id
          ? { ...w, jobsValue: w.jobsValue + workerEarns, completedJobs: w.completedJobs + 1 }
          : w
      )
    );
    setRecentBookings((prev) => [
      { id: Date.now(), name: worker.name, trade: worker.trade, rate: total, fee, date: dateDisplay, slot: selectedSlot },
      ...prev.slice(0, 4)
    ]);
    setSelectedWorker(null);
    showToast(`Pre-booked ${worker.name} for ${dateDisplay} at ${selectedSlot}!`);
  };

  const handlePassAssessment = (workerId) => {
    const avgScore =
      (checklist.skill + checklist.safety + checklist.accuracy + checklist.professionalism) / 4;
    if (avgScore >= 7) {
      setWorkers((prev) =>
        prev.map((w) =>
          w.id === workerId
            ? {
                ...w,
                level: 2,
                itiId: `ITI-UP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                matchScore: Math.min(99, w.matchScore + 8)
              }
            : w
        )
      );
      showToast(`ITI Verification Passed (${avgScore.toFixed(1)}/10)! Upgraded to L2 Verified.`);
    } else {
      showToast(`Score ${avgScore.toFixed(1)}/10 is below ITI pass threshold (7.0).`);
    }
  };

  const renderBadge = (level) => {
    if (level === 3) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3 h-3" /> L3 ITI Master
        </span>
      );
    }
    if (level === 2) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 border border-blue-200">
          <UserCheck className="w-3 h-3" /> L2 ITI Verified
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
        Pending ITI Check
      </span>
    );
  };

  const filteredWorkers = workers
    .filter((w) => selectedTrade === 'All' || w.trade === selectedTrade)
    .filter((w) => !onlyVerified || w.level >= 2)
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

  const verifiedCount = workers.filter((w) => w.level >= 2).length;
  const activeWorker = workers[1]; // Amit Verma
  const pendingWorker = workers[0]; // Rajesh Kumar
  const avgChecklistScore = (
    (checklist.skill + checklist.safety + checklist.accuracy + checklist.professionalism) / 4
  ).toFixed(1);

  // 1. LOGIN GATE SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-700 to-emerald-800 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 space-y-5">
          <div className="text-center space-y-1">
            <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-sm">
              <BadgeCheck className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">SaathiSeva</h1>
            <p className="text-xs text-slate-500">
              {lang === 'en'
                ? 'ITI-Verified Skilled Workers for Every Home'
                : 'हर घर के लिए ITI-सत्यापित कुशल कामगार'}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700">Continue as</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'customer', label: 'Household', icon: Users },
                { id: 'worker', label: 'Skilled Worker', icon: Briefcase },
                { id: 'assessor', label: 'ITI Assessor', icon: ClipboardCheck },
                { id: 'admin', label: 'Admin', icon: LayoutDashboard }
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

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRole(selectedLoginRole);
              setIsLoggedIn(true);
              showToast(`Signed in as ${selectedLoginRole}`);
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
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl flex flex-col relative">

        {/* Top Header */}
        <header className="bg-gradient-to-r from-teal-800 to-teal-600 text-white p-4 pb-5 rounded-b-3xl shadow-md sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="w-5 h-5 text-emerald-300" />
                <h1 className="text-xl font-extrabold tracking-tight">SaathiSeva</h1>
              </div>
              <p className="text-xs text-teal-100 mt-0.5">
                {lang === 'en' ? 'ITI-Verified Skilled Professionals' : 'ITI-सत्यापित कुशल कामगार'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/20 px-2.5 py-1.5 rounded-full text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 border border-white/20 px-2.5 py-1.5 rounded-full text-xs font-semibold transition"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {role === 'customer' && (
            <div className="mt-3 relative">
              <Search className="w-4 h-4 text-teal-200 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search carpenter, electrician, team...' : 'बढ़ई, इलेक्ट्रीशियन या टीम खोजें...'}
                className="w-full bg-white/15 placeholder-teal-100/80 text-white text-sm pl-9 pr-3 py-2 rounded-xl border border-white/20 focus:outline-none focus:bg-white/25 transition"
              />
            </div>
          )}
        </header>

        {/* Floating Toast */}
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
              <div className="bg-white border border-teal-100 rounded-2xl p-3.5 shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 bg-teal-50 rounded-xl text-teal-700 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Skill-First Matching' : 'कौशल-आधारित मिलान'}
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Book solo pros or 2-person ITI-verified teams.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOnlyVerified(!onlyVerified)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition shrink-0 ${
                    onlyVerified
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {onlyVerified ? 'ITI Only ✓' : 'ITI Only'}
                </button>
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

              {/* Grouped Worker Sections */}
              <div className="space-y-5">
                {Object.entries(groupedWorkers).map(([trade, list]) => (
                  <section key={trade} className="space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
                        <span>{CATEGORY_META[trade]?.emoji}</span>
                        <span>{CATEGORY_META[trade]?.label || trade}</span>
                      </h3>
                      <span className="text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-full">
                        {list.length} listings
                      </span>
                    </div>

                    <div className="space-y-3">
                      {list.map((worker) => (
                        <div
                          key={worker.id}
                          className={`bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition space-y-3 ${
                            worker.isTeam ? 'border-purple-200 ring-1 ring-purple-100' : 'border-slate-200/80'
                          }`}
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
                                  {worker.isTeam && worker.members && (
                                    <p className="text-[11px] text-purple-700 font-medium mt-1">
                                      Includes: {worker.members.join(' + ')}
                                    </p>
                                  )}
                                </div>
                                <div className="text-right shrink-0">
                                  <p className="font-extrabold text-teal-700 text-base">₹{worker.rate}</p>
                                  <p className="text-[10px] text-slate-400">
                                    {worker.isTeam ? 'team rate' : 'per visit'}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {worker.isTeam && (
                              <span className="inline-flex items-center gap-1 text-[11px] bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full font-semibold">
                                <Users className="w-3 h-3" /> Team of {worker.teamSize}
                              </span>
                            )}
                            {renderBadge(worker.level)}
                            {worker.level >= 2 && (
                              <span className="inline-flex items-center gap-1 text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono font-semibold">
                                {worker.itiId}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-xs text-slate-700 ml-auto font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {worker.rating}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 pt-2.5 border-t border-slate-100">
                            <div className="flex-1">
                              <div className="flex justify-between text-[11px] mb-1">
                                <span className="text-slate-500 font-medium">Skill Match</span>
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
                              onClick={() => openBookingModal(worker)}
                              className={`active:scale-95 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1 shadow-sm transition shrink-0 ${
                                worker.isTeam ? 'bg-purple-700 hover:bg-purple-800' : 'bg-teal-700 hover:bg-teal-800'
                              }`}
                            >
                              {worker.isTeam ? 'Book Team' : lang === 'en' ? 'Book Slot' : 'बुक करें'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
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
                  <p className="text-xs text-slate-500">{activeWorker.trade} • {activeWorker.itiId}</p>
                </div>
                {renderBadge(activeWorker.level)}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Wallet className="w-3.5 h-3.5 text-teal-600" /> Direct Earnings
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1.5">
                    ₹{activeWorker.jobsValue.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">88% of every booking</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs text-blue-800 font-medium">
                    <Award className="w-3.5 h-3.5" /> Verified Jobs
                  </div>
                  <p className="text-2xl font-extrabold text-blue-900 mt-1.5">
                    {activeWorker.completedJobs}
                  </p>
                  <p className="text-[10px] text-blue-700 font-semibold mt-0.5">{activeWorker.rating}★ avg rating</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-900">ITI Skill Passport</h3>
                  <span className="text-xs font-bold text-teal-700">{activeWorker.completedJobs}/50 jobs</span>
                </div>
                <p className="text-xs text-slate-500">
                  Zero middlemen. Your ITI verification boosts your ranking and direct household bookings.
                </p>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-teal-600 to-emerald-500 h-full rounded-full transition-all"
                    style={{ width: `${Math.min(100, (activeWorker.completedJobs / 50) * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  {Math.max(0, 50 - activeWorker.completedJobs)} more jobs to unlock L3 ITI Master badge.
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

          {/* ITI ASSESSOR VIEW */}
          {role === 'assessor' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5">
                <h2 className="text-sm font-bold text-blue-900">ITI Practical Skill Verification</h2>
                <p className="text-xs text-blue-700 mt-0.5">
                  Assess workers practically before granting the L2 ITI Verified badge.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-10 h-10 rounded-xl ${pendingWorker.avatarBg} text-white font-bold flex items-center justify-center text-xs`}>
                      {pendingWorker.initials}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{pendingWorker.name}</h3>
                      <p className="text-xs text-slate-500">{pendingWorker.trade} • {pendingWorker.itiId}</p>
                    </div>
                  </div>
                  {renderBadge(pendingWorker.level)}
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
                  <span className="text-slate-600 font-medium">ITI Pass Threshold (7.0+)</span>
                  <span className={`font-extrabold text-sm ${avgChecklistScore >= 7 ? 'text-emerald-700' : 'text-red-600'}`}>
                    {avgChecklistScore} / 10
                  </span>
                </div>

                <button
                  onClick={() => handlePassAssessment(pendingWorker.id)}
                  className="w-full bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition"
                >
                  Approve & Issue ITI Verification ID
                </button>
              </div>
            </div>
          )}

          {/* ADMIN PLATFORM OVERVIEW */}
          {role === 'admin' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900">Platform Overview</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-teal-700 to-teal-800 text-white rounded-2xl p-4 shadow-md">
                  <p className="text-xs text-teal-100 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Commission (12%)
                  </p>
                  <p className="text-2xl font-extrabold mt-1">₹{totalCommission.toLocaleString()}</p>
                </div>
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-4 shadow-md">
                  <p className="text-xs text-slate-300">Total Bookings</p>
                  <p className="text-2xl font-extrabold mt-1">₹{totalBookingValue.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-800 text-sm mb-1">Commission-Driven Split</p>
                <div className="w-full h-3 rounded-full overflow-hidden flex">
                  <div className="bg-emerald-500 h-full" style={{ width: '88%' }} />
                  <div className="bg-teal-600 h-full" style={{ width: '12%' }} />
                </div>
                <div className="flex justify-between pt-1">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> 88% Direct to Worker</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-600" /> 12% Platform Fee</span>
                </div>
                <p className="pt-2 border-t border-slate-100">
                  <strong>ITI-Verified Listings:</strong> {verifiedCount} / {workers.length} (including 2-person teams)
                </p>
              </div>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
                  <h3 className="text-sm font-bold text-slate-800">Recent Pre-Bookings</h3>
                  {recentBookings.map((b) => (
                    <div key={b.id} className="flex justify-between items-center text-xs py-1.5 border-b last:border-0 border-slate-100">
                      <div>
                        <p className="font-semibold text-slate-800">{b.name} ({b.trade})</p>
                        <p className="text-slate-400">{b.date} • {b.slot} • Fee: ₹{b.fee}</p>
                      </div>
                      <span className="font-bold text-teal-700">₹{b.rate}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 grid grid-cols-4 gap-1 z-30">
          {[
            { id: 'customer', label: 'Book', icon: Users },
            { id: 'worker', label: 'Worker', icon: Briefcase },
            { id: 'assessor', label: 'ITI Verify', icon: ClipboardCheck },
            { id: 'admin', label: 'Admin', icon: LayoutDashboard }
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

        {/* Pre-Booking Modal with Upcoming Dates & Available Slots */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">
                    {selectedWorker.isTeam ? 'Pre-Book Team' : 'Pre-Book Service'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedWorker.name} • {selectedWorker.trade}
                  </p>
                  {selectedWorker.isTeam && selectedWorker.members && (
                    <p className="text-[11px] text-purple-700 font-semibold mt-0.5">
                      Team of {selectedWorker.teamSize}: {selectedWorker.members.join(' & ')}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Date Picker (Next 5 Days) */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-teal-600" /> Select Date
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {UPCOMING_DATES.map((d) => {
                    const active = selectedDate === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setSelectedDate(d.id);
                          const firstOpen = TIME_SLOTS.find((s) => !isSlotBooked(selectedWorker.id, d.id, s)) || '';
                          setSelectedSlot(firstOpen);
                        }}
                        className={`flex flex-col items-center justify-center min-w-[72px] py-2 px-2 rounded-xl border text-center transition shrink-0 ${
                          active
                            ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-300'
                        }`}
                      >
                        <span className={`text-[10px] font-semibold ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                          {d.dayName}
                        </span>
                        <span className="text-xs font-extrabold mt-0.5">{d.dateLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Available Time Slots */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-600" /> Available Time Slots
                  </p>
                  <span className="text-[10px] font-semibold text-emerald-700">
                    {TIME_SLOTS.filter((s) => !isSlotBooked(selectedWorker.id, selectedDate, s)).length} open
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const booked = isSlotBooked(selectedWorker.id, selectedDate, slot);
                    const active = selectedSlot === slot && !booked;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={booked}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition flex flex-col items-center ${
                          booked
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through'
                            : active
                            ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                            : 'bg-emerald-50/60 text-emerald-800 border-emerald-200 hover:border-teal-400'
                        }`}
                      >
                        <span>{slot}</span>
                        <span className={`text-[9px] font-bold mt-0.5 ${booked ? 'text-slate-400 no-underline' : active ? 'text-teal-100' : 'text-emerald-600'}`}>
                          {booked ? 'Booked' : 'Available'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fee Breakdown */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 space-y-2 text-xs">
                <p className="font-bold text-slate-800 mb-1">Transparent Fee Breakdown</p>
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    {selectedWorker.isTeam ? 'Team Earnings (88%)' : 'Worker Earnings (88%)'}
                  </span>
                  <span className="font-bold text-emerald-700">
                    ₹{selectedWorker.rate - Math.round(selectedWorker.rate * PLATFORM_FEE_RATE)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Platform Commission (12%)</span>
                  <span className="text-teal-700 font-bold">
                    ₹{Math.round(selectedWorker.rate * PLATFORM_FEE_RATE)}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Total Payable</span>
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
                  disabled={!selectedSlot}
                  onClick={() => handleConfirmBooking(selectedWorker)}
                  className={`flex-1 py-3 rounded-xl disabled:bg-slate-300 text-white text-xs font-bold shadow-md transition ${
                    selectedWorker.isTeam ? 'bg-purple-700 hover:bg-purple-800' : 'bg-teal-700 hover:bg-teal-800'
                  }`}
                >
                  Pre-Book ₹{selectedWorker.rate}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}