import React, { useState } from 'react';
import { 
  ShieldCheck, UserCheck, Star, MapPin, Wallet, 
  HeartHandshake, AlertTriangle, CheckCircle2, Globe 
} from 'lucide-react';

const INITIAL_WORKERS = [
  {
    id: 1,
    name: "Sunita Devi",
    trade: "Cook",
    rate: 450,
    distance: "0.8 km",
    rating: 4.9,
    level: 2, // 1: Registered, 2: Practically Verified, 3: Trusted Pro
    rwaVouched: true,
    matchScore: 94,
    jobsValue: 18500,
    completedJobs: 42
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    trade: "Electrician",
    rate: 600,
    distance: "1.4 km",
    rating: 4.7,
    level: 1,
    rwaVouched: false,
    matchScore: 86,
    jobsValue: 4200,
    completedJobs: 7
  }
];

export default function App() {
  const [role, setRole] = useState('customer'); // customer | worker | assessor | admin
  const [lang, setLang] = useState('en'); // en | hi
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [welfarePool, setWelfarePool] = useState(12450);
  const [totalCoopValue, setTotalCoopValue] = useState(185000);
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
    setTimeout(() => setToast(''), 3000);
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
    setSelectedWorker(null);
    showToast(`Booking confirmed! ₹${welfareCut} added to Welfare Pool.`);
  };

  const handlePassAssessment = (workerId) => {
    const avgScore = (checklist.quality + checklist.accuracy + checklist.safety + checklist.completion) / 4;
    if (avgScore >= 7) {
      setWorkers((prev) =>
        prev.map((w) => (w.id === workerId ? { ...w, level: 2 } : w))
      );
      showToast('Assessment Passed! Worker upgraded to Level 2 Verified.');
    } else {
      showToast('Score below threshold (7.0).');
    }
  };

  const renderBadge = (level) => {
    if (level === 3) return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><ShieldCheck className="w-3 h-3" /> L3 Trusted Pro</span>;
    if (level === 2) return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><UserCheck className="w-3 h-3" /> L2 Verified</span>;
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">L1 Registered</span>;
  };

  const activeWorker = workers[0]; // Sunita for worker dashboard demo
  const estimatedDividend = Math.round((activeWorker.jobsValue / totalCoopValue) * (welfarePool * 0.5));

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      {/* Mobile-first App Frame */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col">
        
        {/* Top Header */}
        <header className="bg-teal-700 text-white p-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold tracking-tight">SaathiSeva</h1>
              <p className="text-xs text-teal-100">
                {lang === 'en' ? 'Worker-Owned Home Services' : 'कामगार-स्वामित्व गृह सेवाएं'}
              </p>
            </div>
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 bg-teal-600 hover:bg-teal-500 px-2.5 py-1 rounded-full text-xs font-medium"
            >
              <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
          </div>

          {/* Role Switcher for Demo */}
          <div className="grid grid-cols-4 gap-1 mt-3 bg-teal-800/60 p-1 rounded-lg text-xs">
            {['customer', 'worker', 'assessor', 'admin'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-1.5 rounded-md capitalize font-medium transition ${
                  role === r ? 'bg-white text-teal-800 shadow-sm' : 'text-teal-100'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="m-3 p-3 bg-emerald-600 text-white text-sm rounded-lg flex items-center gap-2 shadow">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {toast}
          </div>
        )}

        {/* Main Content */}
        <main className="p-4 flex-1 space-y-4">
          
          {/* 1. CUSTOMER VIEW */}
          {role === 'customer' && (
            <>
              <div className="bg-teal-50 border border-teal-100 rounded-xl p-3">
                <h2 className="text-sm font-semibold text-teal-900">
                  {lang === 'en' ? 'Verified Help Near You' : 'आपके पास सत्यापित सहायक'}
                </h2>
                <p className="text-xs text-teal-700 mt-0.5">
                  Ranked by AI-assisted fair matching (proximity, skill, rating & fairness).
                </p>
              </div>

              {workers.map((worker) => (
                <div key={worker.id} className="border rounded-xl p-4 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                      <p className="text-xs text-gray-500">{worker.trade} • {worker.distance}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-teal-700">₹{worker.rate}</p>
                      <p className="text-[10px] text-gray-500">per visit</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {renderBadge(worker.level)}
                    {worker.rwaVouched && (
                      <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                        RWA Vouched
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5 text-xs text-gray-700 ml-auto font-medium">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {worker.rating}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-xs text-gray-500">
                      Match Score: <strong className="text-teal-700">{worker.matchScore}%</strong>
                    </span>
                    <button
                      onClick={() => setSelectedWorker(worker)}
                      className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium px-4 py-2 rounded-lg"
                    >
                      {lang === 'en' ? 'Book Now' : 'बुक करें'}
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {/* 2. WORKER DASHBOARD */}
          {role === 'worker' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{activeWorker.name}</h2>
                  <p className="text-xs text-gray-500">{activeWorker.trade} • Co-op Member</p>
                </div>
                {renderBadge(activeWorker.level)}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Wallet className="w-3.5 h-3.5 text-teal-600" /> Total Earnings
                  </div>
                  <p className="text-xl font-bold text-gray-900 mt-1">₹{activeWorker.jobsValue.toLocaleString()}</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700">
                    <HeartHandshake className="w-3.5 h-3.5" /> Est. Dividend
                  </div>
                  <p className="text-xl font-bold text-emerald-800 mt-1">₹{estimatedDividend.toLocaleString()}</p>
                </div>
              </div>

              <div className="border rounded-xl p-4 space-y-2">
                <h3 className="text-sm font-semibold text-gray-800">Portable Work Passport</h3>
                <p className="text-xs text-gray-500">
                  {activeWorker.completedJobs} verified jobs completed with a {activeWorker.rating}★ rating.
                </p>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full w-4/5"></div>
                </div>
                <p className="text-[11px] text-gray-500">8 more jobs to unlock Level 3 Trusted Pro badge.</p>
              </div>

              <button
                onClick={() => showToast('SOS Alert sent with live location to emergency contact.')}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl text-sm"
              >
                <AlertTriangle className="w-4 h-4" /> One-Tap Safety SOS
              </button>
            </div>
          )}

          {/* 3. ASSESSOR CHECKLIST VIEW */}
          {role === 'assessor' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                <h2 className="text-sm font-semibold text-blue-900">ITI / Partner Practical Assessment</h2>
                <p className="text-xs text-blue-700">Score trade checklist to upgrade Level 1 workers to Level 2.</p>
              </div>

              <div className="border rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900">{workers[1].name} ({workers[1].trade})</h3>
                  {renderBadge(workers[1].level)}
                </div>

                {Object.keys(checklist).map((key) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="capitalize font-medium text-gray-700">{key} Score</span>
                      <span className="font-bold text-teal-700">{checklist[key]}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={checklist[key]}
                      onChange={(e) => setChecklist({ ...checklist, [key]: Number(e.target.value) })}
                      className="w-full accent-teal-700"
                    />
                  </div>
                ))}

                <button
                  onClick={() => handlePassAssessment(workers[1].id)}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-2.5 rounded-lg text-sm"
                >
                  Submit & Issue L2 Badge
                </button>
              </div>
            </div>
          )}

          {/* 4. ADMIN CO-OP DASHBOARD */}
          {role === 'admin' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-gray-900">Cooperative Overview</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-teal-700 text-white rounded-xl p-4">
                  <p className="text-xs text-teal-100">Welfare Pool</p>
                  <p className="text-2xl font-bold mt-1">₹{welfarePool.toLocaleString()}</p>
                </div>
                <div className="bg-slate-800 text-white rounded-xl p-4">
                  <p className="text-xs text-slate-300">Total Jobs Value</p>
                  <p className="text-2xl font-bold mt-1">₹{totalCoopValue.toLocaleString()}</p>
                </div>
              </div>
              <div className="border rounded-xl p-4 text-xs text-gray-600 space-y-1">
                <p><strong>Active Members:</strong> {workers.length} (Illustrative demo data)</p>
                <p><strong>Fee Split:</strong> 92% Worker / 4% Platform / 4% Welfare Pool</p>
              </div>
            </div>
          )}
        </main>

        {/* Transparent Payment Split Modal */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Transparent Price Split</h3>
              <p className="text-xs text-gray-500">Booking {selectedWorker.name} ({selectedWorker.trade})</p>

              <div className="bg-slate-50 rounded-xl p-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Worker Take-Home (92%)</span>
                  <span className="font-bold text-emerald-700">₹{Math.round(selectedWorker.rate * 0.92)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Cost (4%)</span>
                  <span>₹{Math.round(selectedWorker.rate * 0.04)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Worker Welfare Pool (4%)</span>
                  <span className="text-teal-700 font-medium">₹{Math.round(selectedWorker.rate * 0.04)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total (UPI Test Mode)</span>
                  <span>₹{selectedWorker.rate}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="flex-1 py-2.5 rounded-lg border text-sm font-medium text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleConfirmBooking(selectedWorker)}
                  className="flex-1 py-2.5 rounded-lg bg-teal-700 text-white text-sm font-medium"
                >
                  Pay & Book
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}