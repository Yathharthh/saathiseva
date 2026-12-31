import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

const PLATFORM_FEE_RATE = 0.1;

const CATEGORIES = [
  { id: 'Carpenter',   label: 'Carpenter',   icon: '🪚', bg: 'bg-amber-50 text-amber-700' },
  { id: 'Electrician', label: 'Electrician', icon: '⚡', bg: 'bg-yellow-50 text-yellow-700' },
  { id: 'Plumber',     label: 'Plumber',     icon: '🔧', bg: 'bg-blue-50 text-blue-700' },
  { id: 'Painter',     label: 'Painter',     icon: '🎨', bg: 'bg-pink-50 text-pink-700' },
  { id: 'AC Repair',   label: 'AC Repair',   icon: '❄️', bg: 'bg-cyan-50 text-cyan-700' },
  { id: 'Cleaning',    label: 'Cleaning',    icon: '🧹', bg: 'bg-emerald-50 text-emerald-700' },
];

const UPCOMING_DATES = [
  { id: 'today',    dayName: 'Today',    dateLabel: '31 Dec' },
  { id: 'tomorrow', dayName: 'Tomorrow', dateLabel: '1 Jan' },
  { id: 'day3',     dayName: 'Sat',      dateLabel: '2 Jan' },
];

const TIME_SLOTS = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];

const INITIAL_WORKERS = [
  { id: 1, name: 'Amit Verma',    trade: 'Carpenter',   rate: 399, rating: 4.8, completedJobs: 42, jobsValue: 16500, area: 'Indirapuram, Ghaziabad' },
  { id: 2, name: 'Rajesh Sharma', trade: 'Carpenter',   rate: 349, rating: 4.6, completedJobs: 28, jobsValue: 9800,  area: 'Vaishali, Ghaziabad' },
  { id: 3, name: 'Vikram Singh',  trade: 'Electrician', rate: 299, rating: 4.9, completedJobs: 64, jobsValue: 19200, area: 'Raj Nagar Ext., Ghaziabad' },
  { id: 4, name: 'Suresh Kumar',  trade: 'Plumber',     rate: 329, rating: 4.7, completedJobs: 35, jobsValue: 11500, area: 'Crossings Republik' },
  { id: 5, name: 'Manoj Tiwari',  trade: 'Painter',     rate: 499, rating: 4.5, completedJobs: 19, jobsValue: 9400,  area: 'Vasundhara, Ghaziabad' },
  { id: 6, name: 'Deepak Gupta',  trade: 'AC Repair',   rate: 449, rating: 4.8, completedJobs: 51, jobsValue: 22900, area: 'Indirapuram, Ghaziabad' },
  { id: 7, name: 'Sunita Devi',   trade: 'Cleaning',    rate: 249, rating: 4.9, completedJobs: 78, jobsValue: 19400, area: 'Kaushambi, Ghaziabad' },
];

export default function App() {
  const [role, setRole] = useState('customer'); // 'customer' | 'worker'
  const [activeCategory, setActiveCategory] = useState(null); // null = icon grid front page
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI / Online');
  const [bookedSlots, setBookedSlots] = useState({});
  const [recentBookings, setRecentBookings] = useState([]);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [totalCommission, setTotalCommission] = useState(0);
  const [totalBookingValue, setTotalBookingValue] = useState(0);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // Load live bookings from Supabase on startup
  useEffect(() => {
    const fetchBookings = async () => {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('id', { ascending: false });

      if (error) {
        console.error('SUPABASE FETCH ERROR:', error);
        return;
      }

      if (data && data.length > 0) {
        setRecentBookings(
          data.map((b) => ({
            id: b.id,
            workerId: b.worker_id,
            workerName: b.worker_name,
            customerName: b.customer_name,
            area: b.area,
            trade: b.trade,
            rate: b.rate,
            fee: b.fee,
            workerEarns: b.worker_earns,
            dateLabel: b.date_label,
            slot: b.slot,
            paymentMethod: b.payment_method,
            status: b.status,
          }))
        );
      }
    };
    fetchBookings();
  }, []);

  const calculatePrice = (worker) => {
    const base = worker.rate;
    return { base, total: base };
  };

  const handleConfirmBooking = async (worker) => {
    if (!selectedSlot) return;
    const pricing = calculatePrice(worker);
    const total = pricing.total;
    const fee = Math.round(total * PLATFORM_FEE_RATE);
    const workerEarns = total - fee;
    const dateObj = UPCOMING_DATES.find((d) => d.id === selectedDate);
    const dateDisplay = dateObj ? `${dateObj.dayName}, ${dateObj.dateLabel}` : selectedDate;

    setBookedSlots((prev) => ({
      ...prev,
      [`${worker.id}_${selectedDate}_${selectedSlot}`]: true,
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

    const { data, error } = await supabase
      .from('bookings')
      .insert([{
        worker_id: worker.id,
        worker_name: worker.name,
        customer_name: 'Household Customer',
        area: 'Ghaziabad, UP',
        trade: worker.trade,
        rate: total,
        fee,
        worker_earns: workerEarns,
        date_label: dateDisplay,
        slot: selectedSlot,
        payment_method: paymentMethod,
        status: 'pending',
      }])
      .select()
      .single();

    if (error) {
      console.error('SUPABASE INSERT ERROR:', error);
    } else {
      console.log('SUPABASE INSERT SUCCESS:', data);
    }

    const bookingRecord = {
      id: data?.id ?? Date.now(),
      workerId: worker.id,
      workerName: worker.name,
      customerName: 'Household Customer',
      area: 'Ghaziabad, UP',
      trade: worker.trade,
      rate: total,
      fee,
      workerEarns,
      dateLabel: dateDisplay,
      slot: selectedSlot,
      paymentMethod,
      status: 'pending',
    };

    setRecentBookings((prev) => [bookingRecord, ...prev]);
    setConfirmedBooking(bookingRecord);
    setSelectedWorker(null);
    setSelectedSlot(null);
    showToast('Booking confirmed!');
  };

  const handleBookingDecision = async (bookingId, decision) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status: decision })
      .eq('id', bookingId);

    if (error) {
      console.error('SUPABASE UPDATE ERROR:', error);
    }

    setRecentBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: decision } : b))
    );
    showToast(decision === 'accepted' ? 'Booking accepted! Customer notified.' : 'Booking declined.');
  };

  const filteredWorkers = activeCategory
    ? workers.filter((w) => w.trade.toLowerCase() === activeCategory.toLowerCase())
    : [];

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:py-4">
      <div className="w-full max-w-md bg-slate-50 min-h-screen sm:min-h-[820px] sm:rounded-3xl shadow-xl overflow-hidden flex flex-col relative">

        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <div
            onClick={() => {
              setRole('customer');
              setActiveCategory(null);
              setSelectedWorker(null);
              setConfirmedBooking(null);
            }}
            className="cursor-pointer"
          >
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">NailedIt</h1>
            <p className="text-[11px] text-slate-500 -mt-0.5">Ghaziabad, UP</p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setRole('customer')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                role === 'customer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => setRole('worker')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                role === 'worker' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              Worker
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 pb-10">
          {role === 'customer' ? (
            confirmedBooking ? (
              /* Confirmation Screen */
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm mt-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mx-auto mb-3">
                  ✓
                </div>
                <h2 className="text-lg font-bold text-slate-900">Booking Confirmed!</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {confirmedBooking.workerName} ({confirmedBooking.trade})
                </p>
                <div className="mt-4 bg-slate-50 rounded-xl p-3 text-left text-xs space-y-1.5 text-slate-700">
                  <div className="flex justify-between"><span>Date</span><span className="font-semibold">{confirmedBooking.dateLabel}</span></div>
                  <div className="flex justify-between"><span>Time Slot</span><span className="font-semibold">{confirmedBooking.slot}</span></div>
                  <div className="flex justify-between"><span>Payment</span><span className="font-semibold">{confirmedBooking.paymentMethod}</span></div>
                  <div className="flex justify-between border-t border-slate-200 pt-1.5"><span>Total</span><span className="font-bold text-slate-900">₹{confirmedBooking.rate}</span></div>
                </div>
                <button
                  onClick={() => {
                    setConfirmedBooking(null);
                    setActiveCategory(null);
                  }}
                  className="mt-5 w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
                >
                  Back to Categories
                </button>
              </div>
            ) : selectedWorker ? (
              /* Booking Slot Picker View */
              <div>
                <button
                  onClick={() => { setSelectedWorker(null); setSelectedSlot(null); }}
                  className="mb-3 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ← Back to {activeCategory}
                </button>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">{selectedWorker.name}</h2>
                      <p className="text-xs text-slate-500">{selectedWorker.trade} • {selectedWorker.area}</p>
                      <p className="text-xs text-amber-600 font-semibold mt-1">★ {selectedWorker.rating} ({selectedWorker.completedJobs} jobs)</p>
                    </div>
                    <span className="text-base font-extrabold text-slate-900">₹{selectedWorker.rate}</span>
                  </div>

                  {/* Date Picker */}
                  <p className="text-xs font-semibold text-slate-700 mt-5 mb-2">Select Date</p>
                  <div className="grid grid-cols-3 gap-2">
                    {UPCOMING_DATES.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setSelectedDate(d.id)}
                        className={`p-2 rounded-xl border text-center transition ${
                          selectedDate === d.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        <div className="text-xs font-bold">{d.dayName}</div>
                        <div className="text-[11px] opacity-80">{d.dateLabel}</div>
                      </button>
                    ))}
                  </div>

                  {/* Slot Picker */}
                  <p className="text-xs font-semibold text-slate-700 mt-4 mb-2">Select Time Slot</p>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const isBooked = bookedSlots[`${selectedWorker.id}_${selectedDate}_${slot}`];
                      return (
                        <button
                          key={slot}
                          disabled={isBooked}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2 px-1 rounded-xl border text-[11px] font-semibold transition ${
                            isBooked
                              ? 'bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed'
                              : selectedSlot === slot
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  {/* Payment Method */}
                  <p className="text-xs font-semibold text-slate-700 mt-4 mb-2">Payment Method</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['UPI / Online', 'Cash on Service'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setPaymentMethod(m)}
                        className={`py-2 rounded-xl border text-xs font-semibold transition ${
                          paymentMethod === m
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <button
                    disabled={!selectedSlot}
                    onClick={() => handleConfirmBooking(selectedWorker)}
                    className={`mt-5 w-full py-3 rounded-xl text-sm font-bold transition ${
                      selectedSlot
                        ? 'bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.99]'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Confirm Booking • ₹{selectedWorker.rate}
                  </button>
                </div>
              </div>
            ) : !activeCategory ? (
              /* ── VIEW 1: Clean Category Icon Grid (Front Page) ── */
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-0.5">What do you need help with?</h2>
                <p className="text-xs text-slate-500 mb-4">Tap a category to view available professionals</p>

                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.map((cat) => {
                    const count = workers.filter(
                      (w) => w.trade.toLowerCase() === cat.id.toLowerCase()
                    ).length;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 active:scale-95 transition"
                      >
                        <span className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-2.5 ${cat.bg}`}>
                          {cat.icon}
                        </span>
                        <span className="font-bold text-sm text-slate-900">{cat.label}</span>
                        <span className="text-[11px] text-slate-400 mt-0.5">
                          {count} {count === 1 ? 'worker' : 'workers'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* ── VIEW 2: Workers List for Selected Category ── */
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={() => setActiveCategory(null)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition"
                  >
                    ← Back
                  </button>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 leading-tight">{activeCategory}</h2>
                    <p className="text-xs text-slate-500">
                      {filteredWorkers.length} {filteredWorkers.length === 1 ? 'professional' : 'professionals'} available
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredWorkers.map((worker) => (
                    <div
                      key={worker.id}
                      className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-bold text-sm text-slate-900">{worker.name}</h3>
                        <p className="text-xs text-slate-500">{worker.area}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs">
                          <span className="text-amber-600 font-semibold">★ {worker.rating}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500">{worker.completedJobs} jobs</span>
                          <span className="text-slate-300">•</span>
                          <span className="font-bold text-slate-900">₹{worker.rate}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedWorker(worker)}
                        className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 active:scale-95 transition"
                      >
                        Book
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : (
            /* ── WORKER DASHBOARD ── */
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-0.5">Incoming Jobs</h2>
              <p className="text-xs text-slate-500 mb-4">Accept or decline customer requests</p>

              {recentBookings.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                  No bookings yet. Switch to Customer to create one!
                </div>
              ) : (
                <div className="space-y-3">
                  {recentBookings.map((b) => (
                    <div key={b.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-bold text-sm text-slate-900">{b.workerName}</p>
                          <p className="text-xs text-slate-500">{b.trade} • {b.dateLabel} at {b.slot}</p>
                          <p className="text-xs text-slate-600 mt-1">Earn: <span className="font-bold text-emerald-700">₹{b.workerEarns}</span> ({b.paymentMethod})</p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            b.status === 'accepted'
                              ? 'bg-emerald-100 text-emerald-700'
                              : b.status === 'declined'
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      {b.status === 'pending' && (
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <button
                            onClick={() => handleBookingDecision(b.id, 'accepted')}
                            className="py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleBookingDecision(b.id, 'declined')}
                            className="py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold hover:bg-rose-100"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg z-50">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}