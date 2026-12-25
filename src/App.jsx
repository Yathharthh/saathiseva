import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck, UserCheck, Star, MapPin, Wallet,
  CheckCircle2, Globe, Search, Clock, CalendarDays,
  Award, Users, ClipboardCheck, LayoutDashboard,
  Briefcase, X, LogOut, BadgeCheck,
  TrendingUp, AlertTriangle, Bell, ChevronRight,
  Check, Menu, MessageSquare, Send, Image as ImageIcon,
  Mic, Square, Play, Pause
} from 'lucide-react';

const HardHatIcon = ({ color = '#16a34a', className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Inner suspension strap */}
    <path
      d="M24 33C28 40 42 42 49 36L47 32C41 36 31 35 28 31L24 33Z"
      fill="#64748b"
      stroke="#0f172a"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Main dome */}
    <path
      d="M11 28C11 15 21 6 33 6C45 6 53 14 54 27L52 29L12 29L11 28Z"
      fill={color}
      stroke="#0f172a"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Top ribs */}
    <path d="M23 9C27 7.5 31 7 35 7.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 14C32 10 41 10 47 14" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 17C24 13 29 10 34 8" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    {/* Brim */}
    <path
      d="M4 28C16 26 42 26 60 31C61 33 58 35 52 34C36 32 16 32 5 31C3 30.5 3 29 4 28Z"
      fill={color}
      stroke="#0f172a"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Side badge clip */}
    <rect x="29" y="21" width="9" height="6" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
  </svg>
);

const INITIAL_WORKERS = [
  // Electricians
  {
    id: 1, name: "Rajesh Kumar", initials: "RK", trade: "Electrician", rate: 550, distance: "1.2 km", rating: 4.8, level: 1, itiId: "ITI-PENDING", matchScore: 86, jobsValue: 4200, completedJobs: 7,
    area: "Vaishali Sec-4, Ghaziabad", experience: "3 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Nitin G.", area: "Vaishali Sec-3", rating: 5, text: "Installed ceiling fans and fixed a loose switchboard neatly." },
      { user: "Asha D.", area: "Vasundhara", rating: 4, text: "Polite and on time. Waiting on final ITI verification badge." }
    ]
  },
  {
    id: 2, name: "Amit Verma", initials: "AV", trade: "Electrician", rate: 600, distance: "1.8 km", rating: 4.9, level: 4, itiId: "ITI-UP-2024-8821", matchScore: 95, jobsValue: 18400, completedJobs: 31,
    area: "Indirapuram, Ghaziabad", experience: "6 yrs exp", languages: "Hindi, English",
    reviews: [
      { user: "Ritu M.", area: "Vaishali Sec-4", rating: 5, text: "Fixed our MCB board quickly and explained everything clearly." },
      { user: "Sandeep K.", area: "Indirapuram", rating: 5, text: "Very punctual, neat wiring work, and fair pricing." }
    ]
  },
  // Plumbers
  {
    id: 3, name: "Suresh Pal", initials: "SP", trade: "Plumber", rate: 450, distance: "1.0 km", rating: 4.7, level: 3, itiId: "ITI-UP-2023-4109", matchScore: 94, jobsValue: 21500, completedJobs: 51,
    area: "Kaushambi, Ghaziabad", experience: "8 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Manish T.", area: "Kaushambi", rating: 5, text: "Solved a stubborn bathroom leak in 20 minutes." },
      { user: "Seema B.", area: "Vaishali Sec-1", rating: 4, text: "Clean geyser fitting and transparent rates." }
    ]
  },
  {
    id: 4, name: "Vikram Yadav", initials: "VY", trade: "Plumber", rate: 500, distance: "1.9 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-5532", matchScore: 89, jobsValue: 11200, completedJobs: 23,
    area: "Vasundhara Sec-12, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Deepa N.", area: "Vasundhara", rating: 5, text: "Replaced kitchen sink tap and checked all joints for leaks." },
      { user: "Rahul S.", area: "Indirapuram", rating: 4, text: "Good work and polite behavior." }
    ]
  },
  // Cooks
  {
    id: 5, name: "Sunita Devi", initials: "SD", trade: "Cook", rate: 450, distance: "0.8 km", rating: 4.9, level: 2, itiId: "ITI-UP-2024-1190", matchScore: 96, jobsValue: 18500, completedJobs: 42,
    area: "Vaishali Sec-2, Ghaziabad", experience: "7 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Priya K.", area: "Vaishali Sec-2", rating: 5, text: "Hygienic North Indian cooking and always leaves the kitchen spotless." },
      { user: "Alok J.", area: "Kaushambi", rating: 5, text: "Great for family dinner prep, very reliable." }
    ]
  },
  {
    id: 6, name: "Pooja Gupta", initials: "PG", trade: "Cook", rate: 400, distance: "1.5 km", rating: 4.7, level: 1, itiId: "ITI-UP-2024-3012", matchScore: 90, jobsValue: 9600, completedJobs: 19,
    area: "Indirapuram, Ghaziabad", experience: "4 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Neha R.", area: "Indirapuram", rating: 5, text: "Makes delicious tiffin meals with less oil." },
      { user: "Karan V.", area: "Vasundhara", rating: 4, text: "Punctual and listens to spice preferences." }
    ]
  },
  // Cleaners + Team
  {
    id: 7, name: "Meena Sharma", initials: "MS", trade: "Cleaner", rate: 350, distance: "0.5 km", rating: 4.8, level: 3, itiId: "ITI-UP-2023-2044", matchScore: 96, jobsValue: 26400, completedJobs: 68,
    area: "Vaishali Sec-5, Ghaziabad", experience: "6 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Swati M.", area: "Vaishali Sec-5", rating: 5, text: "Deep cleaned the kitchen and balcony thoroughly." },
      { user: "Vivek P.", area: "Vaishali Sec-3", rating: 5, text: "Very trustworthy and quick." }
    ]
  },
  {
    id: 8, name: "Rekha Kumari", initials: "RK", trade: "Cleaner", rate: 380, distance: "1.4 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-7741", matchScore: 88, jobsValue: 8100, completedJobs: 21,
    area: "Vasundhara Sec-15, Ghaziabad", experience: "4 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Anita S.", area: "Vasundhara", rating: 5, text: "Did a great job on bathroom descaling and windows." },
      { user: "Rohit G.", area: "Kaushambi", rating: 4, text: "Polite and brings her own cleaning cloths." }
    ]
  },
  {
    id: 17, name: "Meena & Rekha Crew", initials: "2H", trade: "Cleaner", rate: 680, distance: "0.9 km", rating: 4.8, level: 3, itiId: "2x ITI Verified", isTeam: true, teamSize: 2, members: ["Meena Sharma", "Rekha Kumari"], matchScore: 95, jobsValue: 22400, completedJobs: 29,
    area: "Vaishali & Vasundhara, GZB", experience: "6+ yrs team exp", languages: "Hindi",
    reviews: [
      { user: "Shruti A.", area: "Indirapuram", rating: 5, text: "Booked the 2-person crew for our 3BHK move-in clean. Finished in 3 hours!" },
      { user: "Gaurav L.", area: "Vaishali Sec-4", rating: 5, text: "Great coordination and spotless floors." }
    ]
  },
  // Caregivers
  {
    id: 9, name: "Kavita Nair", initials: "KN", trade: "Caregiver", rate: 700, distance: "1.3 km", rating: 4.9, level: 3, itiId: "ITI-HC-2023-903", matchScore: 97, jobsValue: 32400, completedJobs: 46,
    area: "Indirapuram, Ghaziabad", experience: "9 yrs exp", languages: "Hindi, English, Malayalam",
    reviews: [
      { user: "Dr. Meera R.", area: "Indirapuram", rating: 5, text: "Took wonderful care of my mother post-surgery. Very patient." },
      { user: "Harsh T.", area: "Vaishali Sec-2", rating: 5, text: "Reliable medication reminders and warm companionship." }
    ]
  },
  {
    id: 10, name: "Neha Rawat", initials: "NR", trade: "Caregiver", rate: 650, distance: "2.0 km", rating: 4.8, level: 2, itiId: "ITI-HC-2024-412", matchScore: 91, jobsValue: 14900, completedJobs: 22,
    area: "Raj Nagar Ext, Ghaziabad", experience: "4 yrs exp", languages: "Hindi, English",
    reviews: [
      { user: "Sunil D.", area: "Raj Nagar Ext", rating: 5, text: "Gentle and attentive with senior citizens." },
      { user: "Bhavna K.", area: "Vasundhara", rating: 5, text: "Always punctual and updates the family regularly." }
    ]
  },
  // Carpenters + Team
  {
    id: 16, name: "Sharma & Vishwakarma", initials: "2C", trade: "Carpenter", rate: 1050, distance: "1.4 km", rating: 4.9, level: 4, itiId: "2x ITI Verified", isTeam: true, teamSize: 2, members: ["Ramesh Vishwakarma", "Manoj Sharma"], matchScore: 96, jobsValue: 41200, completedJobs: 38,
    area: "Indirapuram & Vaishali, GZB", experience: "10+ yrs team exp", languages: "Hindi",
    reviews: [
      { user: "Pankaj M.", area: "Indirapuram", rating: 5, text: "Assembled our entire wardrobe and bed in one afternoon!" },
      { user: "Divya S.", area: "Vaishali Sec-6", rating: 5, text: "Zero mess left behind, strong precision work." }
    ]
  },
  {
    id: 11, name: "Ramesh Vishwakarma", initials: "RV", trade: "Carpenter", rate: 550, distance: "1.6 km", rating: 4.8, level: 2, itiId: "ITI-UP-2024-6620", matchScore: 92, jobsValue: 15900, completedJobs: 31,
    area: "Vaishali Sec-6, Ghaziabad", experience: "7 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Tarun B.", area: "Vaishali Sec-6", rating: 5, text: "Fixed sagging modular kitchen hinges perfectly." },
      { user: "Komal P.", area: "Kaushambi", rating: 5, text: "Fair rate and brought all required tools." }
    ]
  },
  {
    id: 12, name: "Manoj Sharma", initials: "MS", trade: "Carpenter", rate: 600, distance: "1.1 km", rating: 4.9, level: 4, itiId: "ITI-UP-2022-1984", matchScore: 95, jobsValue: 28400, completedJobs: 57,
    area: "Indirapuram, Ghaziabad", experience: "11 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Sanjay R.", area: "Indirapuram", rating: 5, text: "Master craftsman—repaired our main teak door lock cleanly." },
      { user: "Preeti G.", area: "Vasundhara", rating: 5, text: "Honest pricing and very neat finishing." }
    ]
  },
  // AC & Appliance
  {
    id: 14, name: "Deepak Singh", initials: "DS", trade: "AC & Appliance", rate: 650, distance: "2.3 km", rating: 4.9, level: 3, itiId: "ITI-UP-2022-3318", matchScore: 95, jobsValue: 29100, completedJobs: 54,
    area: "Crossings Republik, Ghaziabad", experience: "8 yrs exp", languages: "Hindi, English",
    reviews: [
      { user: "Abhishek N.", area: "Crossings Republik", rating: 5, text: "Foam-jet AC service made cooling like new again." },
      { user: "Sonia L.", area: "Indirapuram", rating: 5, text: "Did not push unnecessary gas refills—very honest!" }
    ]
  },
  {
    id: 15, name: "Arjun Chauhan", initials: "AC", trade: "AC & Appliance", rate: 600, distance: "1.7 km", rating: 4.7, level: 1, itiId: "ITI-UP-2024-5109", matchScore: 90, jobsValue: 12800, completedJobs: 24,
    area: "Vasundhara Sec-9, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Kunal M.", area: "Vasundhara", rating: 5, text: "Fixed our washing machine drain pump on the first visit." },
      { user: "Renu J.", area: "Vaishali Sec-3", rating: 4, text: "Quick diagnosis and clean work." }
    ]
  }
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
  Carpenter: { emoji: "🪚", label: "Carpentry" },
  Electrician: { emoji: "⚡", label: "Electrical" },
  Plumber: { emoji: "🔧", label: "Plumbing" },
  Cook: { emoji: "🍳", label: "Cooking" },
  Cleaner: { emoji: "🧹", label: "Cleaning" },
  Caregiver: { emoji: "👵", label: "Caregiving" },
  "AC & Appliance": { emoji: "❄️", label: "AC Repair" }
};

const POPULAR_SERVICES = [
  { title: "Deep Home Cleaning", trade: "Cleaner", price: "₹350", emoji: "🧹" },
  { title: "Wiring & Fan Repair", trade: "Electrician", price: "₹550", emoji: "⚡" },
  { title: "Furniture Assembly", trade: "Carpenter", price: "₹1,050", emoji: "🪚" },
  { title: "AC Servicing", trade: "AC & Appliance", price: "₹650", emoji: "❄️" }
];

const BATCHES = [
  { id: 'neptune', title: 'Neptune', subtitle: 'Green • Level 1', level: 1, color: '#16a34a', pillBg: 'bg-green-600 text-white border-green-600' },
  { id: 'prime', title: 'Prime', subtitle: 'Yellow • Level 2', level: 2, color: '#eab308', pillBg: 'bg-yellow-500 text-slate-900 border-yellow-500' },
  { id: 'audition', title: 'Audition', subtitle: 'Orange • Level 3', level: 3, color: '#f97316', pillBg: 'bg-orange-500 text-white border-orange-500' },
  { id: 'vanguard', title: 'Vanguard', subtitle: 'Red • Level 4', level: 4, color: '#dc2626', pillBg: 'bg-red-600 text-white border-red-600' }
];

const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:30 PM", "3:30 PM", "5:30 PM"];
const PLATFORM_FEE_RATE = 0.12;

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

const formatTimeNow = () =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

export default function App() {
  const [authScreen, setAuthScreen] = useState('splash'); // splash | login
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authRole, setAuthRole] = useState(null); // Strict RBAC: 'customer' | 'worker' | 'assessor' | 'admin'
  const [loginInput, setLoginInput] = useState('');
  const [selectedLoginRole, setSelectedLoginRole] = useState('customer');

  const [role, setRole] = useState('customer');
  const [lang, setLang] = useState('en'); // en | hi
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('All');
  const [selectedBatch, setSelectedBatch] = useState('All'); // 'All' | 'neptune' | 'prime' | 'audition' | 'vanguard'

  const [profileWorker, setProfileWorker] = useState(null);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [bookedSlots, setBookedSlots] = useState({
    [`2_${UPCOMING_DATES[0].id}_11:00 AM`]: true,
    [`11_${UPCOMING_DATES[0].id}_1:30 PM`]: true,
    [`5_${UPCOMING_DATES[1].id}_9:00 AM`]: true
  });

  const [totalCommission, setTotalCommission] = useState(24480);
  const [totalBookingValue, setTotalBookingValue] = useState(204000);
  const [recentBookings, setRecentBookings] = useState([
    {
      id: 101,
      workerId: 2,
      name: "Amit Verma",
      customerName: "Priya Sharma",
      area: "Indirapuram, Ghaziabad",
      trade: "Electrician",
      rate: 600,
      fee: 72,
      workerEarns: 528,
      date: "Today",
      slot: "3:30 PM",
      status: "pending", // 'pending' | 'accepted' | 'rejected'
      workerRated: false,
      customerRated: false
    }
  ]);
  const [toast, setToast] = useState('');

  // Dual-way rating state
  const [customerRating, setCustomerRating] = useState({ score: 4.9, count: 14 });
  const [ratingTarget, setRatingTarget] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  // Direct Chatbox state (Per-Customer Threads: `${workerId}_${customerName}`)
  const [chatWorker, setChatWorker] = useState(null);
  const [chatCustomerName, setChatCustomerName] = useState('Household Customer');
  const [chatSender, setChatSender] = useState('customer');
  const [chatInput, setChatInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState(null);
  const [messagesByWorker, setMessagesByWorker] = useState({
    '2_Priya Sharma': [
      { id: 1, sender: 'worker', type: 'text', text: 'Namaste! Please share a photo of the switchboard if possible.', time: '10:15 AM' },
      { id: 2, sender: 'customer', type: 'text', text: 'Sure, sending a photo and voice note in a moment.', time: '10:16 AM' }
    ]
  });

  // AI Language Translator state
  const [translateTargetLang, setTranslateTargetLang] = useState('hi');
  const [translatedTexts, setTranslatedTexts] = useState({});
  const [translatingId, setTranslatingId] = useState(null);

  const FALLBACK_TRANSLATIONS = {
    hi: {
      "Namaste! Please share a photo of the switchboard if possible.": "नमस्ते! यदि संभव हो तो कृपया स्विचबोर्ड की एक फोटो भेज दें।",
      "Sure, sending a photo and voice note in a moment.": "ज़रूर, मैं अभी एक फोटो और वॉइस नोट भेज रहा/रही हूँ।"
    },
    en: {
      "Namaste! Please share a photo of the switchboard if possible.": "Hello! If possible, please share a photo of the switchboard.",
      "ज़रूर, मैं अभी एक फोटो और वॉइस नोट भेज रहा/रही हूँ।": "Sure, I am sending a photo and voice note right away."
    }
  };

  const fileInputRef = useRef(null);
  const recordTimerRef = useRef(null);
  const chatEndRef = useRef(null);

  const [checklist, setChecklist] = useState({
    skill: 8,
    safety: 9,
    accuracy: 8,
    professionalism: 9
  });

  const activeThreadKey = chatWorker ? `${chatWorker.id}_${chatCustomerName}` : null;

  useEffect(() => {
    if (chatWorker && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatWorker, chatCustomerName, messagesByWorker]);

  useEffect(() => {
    return () => {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogout = (targetScreen = 'splash') => {
    if (isRecording) {
      clearInterval(recordTimerRef.current);
      setIsRecording(false);
      setRecordingSeconds(0);
    }
    setChatWorker(null);
    setProfileWorker(null);
    setSelectedWorker(null);
    setConfirmedBooking(null);
    setRatingTarget(null);
    setIsLoggedIn(false);
    setAuthRole(null);
    setAuthScreen(targetScreen);
  };

  const handleBookingDecision = (bookingId, decision) => {
    setRecentBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: decision } : b))
    );
    if (decision === 'accepted') {
      showToast('Booking accepted! The customer has been notified.');
    } else {
      showToast('Booking rejected.');
    }
  };

  const handleTranslateMessage = async (msg) => {
    if (!msg.text) return;
    if (translatedTexts[msg.id]) {
      setTranslatedTexts((prev) => {
        const copy = { ...prev };
        delete copy[msg.id];
        return copy;
      });
      return;
    }

    setTranslatingId(msg.id);
    try {
      if ('Translator' in self) {
        let sourceLang = translateTargetLang === 'hi' ? 'en' : 'hi';
        if ('LanguageDetector' in self) {
          const detector = await self.LanguageDetector.create();
          const detected = await detector.detect(msg.text);
          if (detected?.[0]?.detectedLanguage) {
            sourceLang = detected[0].detectedLanguage;
          }
          detector.destroy?.();
        }
        const translator = await self.Translator.create({
          sourceLanguage: sourceLang,
          targetLanguage: translateTargetLang
        });
        const result = await translator.translate(msg.text);
        translator.destroy?.();
        setTranslatedTexts((prev) => ({ ...prev, [msg.id]: result }));
      } else {
        const preset = FALLBACK_TRANSLATIONS[translateTargetLang]?.[msg.text];
        const fallbackResult = preset || `[${translateTargetLang.toUpperCase()}] ${msg.text}`;
        setTranslatedTexts((prev) => ({ ...prev, [msg.id]: fallbackResult }));
      }
    } catch {
      const preset = FALLBACK_TRANSLATIONS[translateTargetLang]?.[msg.text];
      setTranslatedTexts((prev) => ({
        ...prev,
        [msg.id]: preset || `[${translateTargetLang.toUpperCase()}] ${msg.text}`
      }));
    } finally {
      setTranslatingId(null);
    }
  };

  const openChat = (worker, customerName = 'Household Customer') => {
    const lockedSender = authRole === 'worker' ? 'worker' : 'customer';
    const threadKey = `${worker.id}_${customerName}`;
    setChatSender(lockedSender);
    setChatCustomerName(customerName);
    setChatWorker(worker);
    if (!messagesByWorker[threadKey]) {
      setMessagesByWorker((prev) => ({
        ...prev,
        [threadKey]: [
          {
            id: Date.now(),
            sender: 'worker',
            type: 'text',
            text: `Hello ${customerName}! I am ${worker.name} (${worker.trade}). You can message, send a photo, or send a voice note here.`,
            time: formatTimeNow()
          }
        ]
      }));
    }
  };

  const appendMessage = (threadKey, msgObj) => {
    if (!threadKey) return;
    setMessagesByWorker((prev) => ({
      ...prev,
      [threadKey]: [...(prev[threadKey] || []), { id: Date.now() + Math.random(), time: formatTimeNow(), ...msgObj }]
    }));
  };

  const handleSendText = (e) => {
    e.preventDefault();
    if (!activeThreadKey || !chatInput.trim()) return;
    appendMessage(activeThreadKey, {
      sender: chatSender,
      type: 'text',
      text: chatInput.trim()
    });
    setChatInput('');
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeThreadKey) return;
    const reader = new FileReader();
    reader.onload = () => {
      appendMessage(activeThreadKey, {
        sender: chatSender,
        type: 'image',
        imageUrl: reader.result,
        fileName: file.name
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const toggleVoiceRecording = () => {
    if (!activeThreadKey) return;
    if (!isRecording) {
      setIsRecording(true);
      setRecordingSeconds(0);
      recordTimerRef.current = setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
    } else {
      clearInterval(recordTimerRef.current);
      const duration = Math.max(1, recordingSeconds);
      setIsRecording(false);
      setRecordingSeconds(0);
      appendMessage(activeThreadKey, {
        sender: chatSender,
        type: 'voice',
        duration: `0:${duration < 10 ? '0' : ''}${duration}`
      });
    }
  };

  const togglePlayVoice = (msgId) => {
    if (playingVoiceId === msgId) {
      setPlayingVoiceId(null);
    } else {
      setPlayingVoiceId(msgId);
      setTimeout(() => setPlayingVoiceId(null), 2500);
    }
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
    const bookingRecord = {
      id: Date.now(),
      workerId: worker.id,
      name: worker.name,
      customerName: "Household Customer",
      area: "Ghaziabad, UP",
      trade: worker.trade,
      rate: total,
      fee,
      workerEarns,
      date: dateDisplay,
      slot: selectedSlot,
      isTeam: worker.isTeam,
      members: worker.members,
      status: 'pending',
      workerRated: false,
      customerRated: false
    };
    setRecentBookings((prev) => [bookingRecord, ...prev.slice(0, 4)]);
    setSelectedWorker(null);
    setConfirmedBooking(bookingRecord);
  };

  const handleSubmitRating = () => {
    if (!ratingTarget) return;

    if (ratingTarget.type === 'customerToWorker') {
      setWorkers((prev) =>
        prev.map((w) => {
          if (w.id !== ratingTarget.workerId) return w;
          const newCount = w.reviews.length + 1;
          const newAvg = Number((((w.rating * w.reviews.length) + ratingStars) / newCount).toFixed(1));
          return {
            ...w,
            rating: newAvg,
            reviews: [
              {
                user: "You (Household)",
                area: "Verified Booking",
                rating: ratingStars,
                text: ratingComment.trim() || "Great service and very punctual."
              },
              ...w.reviews
            ]
          };
        })
      );
      setRecentBookings((prev) =>
        prev.map((b) => (b.id === ratingTarget.bookingId ? { ...b, workerRated: true } : b))
      );
      showToast(`You rated ${ratingTarget.name} ${ratingStars}★!`);
    } else {
      setCustomerRating((prev) => {
        const newCount = prev.count + 1;
        const newScore = Number((((prev.score * prev.count) + ratingStars) / newCount).toFixed(1));
        return { score: newScore, count: newCount };
      });
      setRecentBookings((prev) =>
        prev.map((b) => (b.id === ratingTarget.bookingId ? { ...b, customerRated: true } : b))
      );
      showToast(`Household rated ${ratingStars}★ for safety & behavior!`);
    }

    setRatingTarget(null);
    setRatingStars(5);
    setRatingComment('');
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
                level: Math.min(4, w.level + 1),
                itiId: `ITI-UP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                matchScore: Math.min(99, w.matchScore + 8)
              }
            : w
        )
      );
      showToast(`ITI Verification Passed (${avgScore.toFixed(1)}/10)! Upgraded batch level.`);
    } else {
      showToast(`Score ${avgScore.toFixed(1)}/10 is below ITI pass threshold (7.0).`);
    }
  };

  const renderBadge = (level) => {
    if (level === 4) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-800 border border-red-300">
          <HardHatIcon color="#dc2626" className="w-4 h-3.5" /> Vanguard
        </span>
      );
    }
    if (level === 3) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-orange-800 border border-orange-300">
          <HardHatIcon color="#f97316" className="w-4 h-3.5" /> Audition
        </span>
      );
    }
    if (level === 2) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-yellow-50 text-yellow-800 border border-yellow-300">
          <HardHatIcon color="#eab308" className="w-4 h-3.5" /> Prime
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-800 border border-green-300">
        <HardHatIcon color="#16a34a" className="w-4 h-3.5" /> Neptune
      </span>
    );
  };

  const filteredWorkers = workers
    .filter((w) => selectedTrade === 'All' || w.trade === selectedTrade)
    .filter((w) => {
      if (selectedBatch === 'neptune') return w.level === 1;
      if (selectedBatch === 'prime') return w.level === 2;
      if (selectedBatch === 'audition') return w.level === 3;
      if (selectedBatch === 'vanguard') return w.level === 4;
      return true;
    })
    .filter(
      (w) =>
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.trade.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.level - b.level || b.matchScore - a.matchScore);

  const verifiedCount = workers.filter((w) => w.level >= 2).length;
  const activeWorker = workers[1];
  const pendingWorker = workers[0];
  const avgChecklistScore = (
    (checklist.skill + checklist.safety + checklist.accuracy + checklist.professionalism) / 4
  ).toFixed(1);

  // 1. SPLASH / ONBOARDING SCREEN
  if (!isLoggedIn && authScreen === 'splash') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[36px] bg-gradient-to-b from-emerald-800 via-emerald-700 to-green-900 text-white flex flex-col justify-between p-8 shadow-2xl overflow-hidden relative">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/20 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-green-400/15 blur-2xl" />

          <div className="relative z-10 flex justify-end">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm transition"
            >
              <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
          </div>

          <div className="relative z-10 text-center space-y-4 my-auto">
            <div className="w-16 h-16 bg-white/15 border border-white/25 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm shadow-lg">
              <BadgeCheck className="w-9 h-9 text-emerald-200" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight">SaathiSeva</h1>
              <p className="text-sm text-emerald-100/90 mt-2 max-w-[260px] mx-auto leading-relaxed">
                {lang === 'en'
                  ? 'Finding and connecting with ITI-verified skilled professionals around you.'
                  : 'अपने आसपास ITI-सत्यापित कुशल कामगारों से सीधे जुड़ें।'}
              </p>
            </div>

            <div className="pt-6 space-y-3">
              <button
                onClick={() => setAuthScreen('login')}
                className="w-full bg-white text-emerald-800 hover:bg-emerald-50 font-bold py-3.5 rounded-xl text-sm shadow-lg transition active:scale-95"
              >
                Sign up for SaathiSeva
              </button>
              <button
                onClick={() => setAuthScreen('login')}
                className="w-full bg-transparent border border-white/70 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl text-sm transition active:scale-95"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setAuthRole('customer');
                  setRole('customer');
                  setIsLoggedIn(true);
                }}
                className="w-full text-xs font-semibold text-emerald-100 underline underline-offset-4 pt-1 hover:text-white"
              >
                Skip this step
              </button>
            </div>
          </div>

          <div className="relative z-10 text-center text-[11px] text-emerald-200/80">
            88% Direct to Workers • Role-Locked Security
          </div>
        </div>
      </div>
    );
  }

  // 2. LOGIN / ROLE PICKER SCREEN
  if (!isLoggedIn && authScreen === 'login') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[36px] bg-white shadow-2xl flex flex-col justify-between p-6">
          <div>
            <button
              onClick={() => setAuthScreen('splash')}
              className="text-xs font-semibold text-emerald-700 hover:underline mb-6 inline-flex items-center gap-1"
            >
              ← Back
            </button>

            <div className="space-y-1 mb-6">
              <h1 className="text-2xl font-extrabold text-slate-900">Welcome back</h1>
              <p className="text-xs text-slate-500">Choose your account type to continue</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-6">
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
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold transition ${
                    selectedLoginRole === id
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthRole(selectedLoginRole);
                setRole(selectedLoginRole);
                setIsLoggedIn(true);
                showToast(`Signed in as ${selectedLoginRole}`);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone Number or Email
                </label>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="e.g. 98765 43210 or name@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition"
              >
                Continue as {selectedLoginRole.charAt(0).toUpperCase() + selectedLoginRole.slice(1)}
              </button>
            </form>
          </div>

          <p className="text-center text-[11px] text-slate-400">
            Access is restricted strictly to your signed-in role
          </p>
        </div>
      </div>
    );
  }

  // 3. BOOKING CONFIRMATION SCREEN (Customer Only)
  if (confirmedBooking && authRole === 'customer') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[36px] bg-white shadow-2xl flex flex-col p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-sm font-bold text-slate-900">Booking Confirmation</h2>
            <button
              onClick={() => setConfirmedBooking(null)}
              className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center shadow-md">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
              Thanks, your booking request has been sent.
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your professional can now accept or reject your request. You can message, send photos, send a voice note, or use the AI Translator below.
            </p>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
              <span className="text-xs font-bold text-emerald-900">{confirmedBooking.trade} Service</span>
              <span className="text-xs font-extrabold text-emerald-700">₹{confirmedBooking.rate}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Date</p>
                <p className="font-bold text-slate-800 mt-0.5">{confirmedBooking.date}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Start Time</p>
                <p className="font-bold text-slate-800 mt-0.5">{confirmedBooking.slot}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Assigned Professional</p>
                <p className="font-bold text-slate-800 mt-0.5">{confirmedBooking.name}</p>
                {confirmedBooking.isTeam && confirmedBooking.members && (
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Team: {confirmedBooking.members.join(' + ')}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Worker Earnings (88%)</p>
                <p className="font-bold text-emerald-700 mt-0.5">₹{confirmedBooking.workerEarns}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Platform Fee (12%)</p>
                <p className="font-bold text-slate-700 mt-0.5">₹{confirmedBooking.fee}</p>
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-2 pt-4">
            <button
              onClick={() => {
                const w = workers.find((x) => x.id === confirmedBooking.workerId);
                setConfirmedBooking(null);
                if (w) openChat(w, confirmedBooking.customerName || 'Household Customer');
              }}
              className="w-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold py-3 rounded-xl text-xs hover:bg-emerald-100 transition flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" /> Chat / AI Translate / Voice Note
            </button>
            <button
              onClick={() => {
                const target = {
                  bookingId: confirmedBooking.id,
                  workerId: confirmedBooking.workerId,
                  type: 'customerToWorker',
                  name: confirmedBooking.name
                };
                setConfirmedBooking(null);
                setRatingTarget(target);
              }}
              className="w-full bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs hover:bg-slate-50 transition"
            >
              ★ Rate {confirmedBooking.name}
            </button>
            <button
              onClick={() => setConfirmedBooking(null)}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition"
            >
              Back to Explore
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. MAIN APP VIEW (Strictly Locked to authRole)
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:py-4">
      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-[760px] sm:rounded-[36px] shadow-2xl flex flex-col relative overflow-hidden">

        {/* Top Green Header */}
        <header className="bg-emerald-800 text-white px-4 pt-5 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center">
                <BadgeCheck className="w-4 h-4 text-emerald-100" />
              </div>
              <div>
                <p className="text-[11px] text-emerald-200 leading-none">
                  {lang === 'en' ? 'Good Afternoon' : 'नमस्कार'}
                </p>
                <h1 className="text-sm font-bold tracking-tight mt-0.5">
                  SaathiSeva • <span className="capitalize text-emerald-200">{authRole}</span>
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                className="text-[11px] font-bold bg-emerald-700 hover:bg-emerald-600 px-2.5 py-1 rounded-full transition"
              >
                {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
              <button
                onClick={() => showToast('All ITI verifications are up to date.')}
                className="p-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleLogout('splash')}
                className="p-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {authRole === 'customer' && (
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search for "Home Cleaning", "Carpenter"...' : '"सफाई", "बढ़ई" या काम खोजें...'}
                  className="w-full bg-white text-slate-800 placeholder-slate-400 text-xs font-medium pl-10 pr-4 py-2.5 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-emerald-100 px-1">
                <span>Ghaziabad, UP</span>
                <span className="inline-flex items-center gap-1 bg-emerald-700/80 px-2 py-0.5 rounded-full font-semibold">
                  <Star className="w-3 h-3 fill-emerald-300 text-emerald-300" />
                  Your Household Score: {customerRating.score} ({customerRating.count})
                </span>
              </div>
            </div>
          )}
        </header>

        {/* Floating Toast */}
        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50 p-3 bg-emerald-950 text-white text-xs font-medium rounded-2xl flex items-center gap-2 shadow-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Main Scrollable Content — Strictly Locked to authRole */}
        <main className="p-4 pb-24 flex-1 overflow-y-auto space-y-5 bg-slate-50/60">

          {/* CUSTOMER / EXPLORE TAB */}
          {authRole === 'customer' && (
            <>
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-slate-900">Popular Services</h2>
                  <button
                    onClick={() => setSelectedTrade('All')}
                    className="text-[11px] font-semibold text-emerald-700"
                  >
                    View all ›
                  </button>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {POPULAR_SERVICES.map((svc) => (
                    <button
                      key={svc.title}
                      onClick={() => setSelectedTrade(svc.trade)}
                      className="min-w-[145px] bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition text-left shrink-0"
                    >
                      <div className="h-20 bg-gradient-to-br from-emerald-700 to-green-600 flex items-center justify-center text-3xl relative">
                        <span>{svc.emoji}</span>
                        <span className="absolute top-2 right-2 bg-emerald-950/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          From {svc.price}
                        </span>
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-bold text-slate-800 truncate">{svc.title}</p>
                        <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">ITI Verified</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-slate-900">Browse all categories</h2>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {TRADES.map((trade) => {
                    const active = selectedTrade === trade;
                    return (
                      <button
                        key={trade}
                        onClick={() => setSelectedTrade(trade)}
                        className="flex flex-col items-center gap-1.5 shrink-0"
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center text-lg border transition ${
                            active
                              ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-100'
                          }`}
                        >
                          {trade === 'All' ? '✨' : CATEGORY_META[trade]?.emoji}
                        </div>
                        <span className={`text-[10px] font-semibold ${active ? 'text-emerald-800' : 'text-slate-600'}`}>
                          {trade === 'All' ? 'All' : CATEGORY_META[trade]?.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 4-Batch Level Filter Pills (Green -> Yellow -> Orange -> Red) */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                <button
                  onClick={() => setSelectedBatch('All')}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold border shrink-0 transition ${
                    selectedBatch === 'All'
                      ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  All Levels
                </button>
                {BATCHES.map((batch) => {
                  const active = selectedBatch === batch.id;
                  return (
                    <button
                      key={batch.id}
                      onClick={() => setSelectedBatch(batch.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border shrink-0 transition ${
                        active
                          ? `${batch.pillBg} shadow-sm`
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <HardHatIcon color={active ? '#ffffff' : batch.color} className="w-4 h-3.5" />
                      {batch.title}
                    </button>
                  );
                })}
              </div>

              {/* Workers Grouped by Batch (Neptune -> Prime -> Audition -> Vanguard) */}
              <div className="space-y-5">
                {BATCHES.map((batch) => {
                  const list = filteredWorkers.filter((w) => w.level === batch.level);
                  if (list.length === 0) return null;
                  return (
                    <section key={batch.id} className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                        <div className="flex items-center gap-2">
                          <HardHatIcon color={batch.color} className="w-6 h-5" />
                          <div>
                            <h3 className="text-sm font-extrabold text-slate-900">{batch.title}</h3>
                            <p className="text-[10px] text-slate-500">{batch.subtitle}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">
                          {list.length} worker{list.length > 1 ? 's' : ''}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {list.map((worker) => (
                          <div
                            key={worker.id}
                            className="bg-white border border-slate-100 rounded-2xl p-3.5 shadow-sm hover:shadow-md transition space-y-2.5"
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0 ${
                                worker.isTeam ? 'bg-emerald-900' : 'bg-emerald-700'
                              }`}>
                                {worker.initials}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start gap-2">
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-sm truncate">{worker.name}</h4>
                                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                                      <MapPin className="w-3 h-3 text-emerald-600" /> {worker.area}
                                    </p>
                                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                                      <span>{worker.trade}</span>
                                      <span>•</span>
                                      <span>{worker.distance} away</span>
                                      <span>•</span>
                                      <Star className="w-3 h-3 text-emerald-600 fill-emerald-600" /> {worker.rating} ({worker.completedJobs} jobs)
                                    </p>
                                    {worker.isTeam && worker.members && (
                                      <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                                        Team of {worker.teamSize}: {worker.members.join(' + ')}
                                      </p>
                                    )}
                                  </div>
                                  <span className="bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">
                                    ₹{worker.rate}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {renderBadge(worker.level)}
                              </div>
                              <div className="flex items-center gap-2.5">
                                <button
                                  onClick={() => openChat(worker, 'Household Customer')}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" /> Chat
                                </button>
                                <button
                                  onClick={() => setProfileWorker(worker)}
                                  className="text-xs font-semibold text-slate-600 hover:text-emerald-700"
                                >
                                  Profile
                                </button>
                                <button
                                  onClick={() => openBookingModal(worker)}
                                  className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-0.5"
                                >
                                  Book <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          )}

          {/* WORKER DASHBOARD */}
          {authRole === 'worker' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center">
                  {activeWorker.initials}
                </div>
                <div className="flex-1">
                  <h2 className="text-base font-bold text-slate-900">{activeWorker.name}</h2>
                  <p className="text-xs text-slate-500">{activeWorker.trade} • {activeWorker.area}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">{activeWorker.itiId}</p>
                </div>
                {renderBadge(activeWorker.level)}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Wallet className="w-3.5 h-3.5 text-emerald-700" /> Direct Earnings
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">
                    ₹{activeWorker.jobsValue.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-semibold">88% payout</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 shadow-sm">
                  <p className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> Completed
                  </p>
                  <p className="text-2xl font-extrabold text-emerald-900 mt-1">
                    {activeWorker.completedJobs}
                  </p>
                  <p className="text-[10px] text-emerald-700 font-semibold">{activeWorker.rating}★ rating</p>
                </div>
              </div>

              {/* Incoming Customer Requests (Accept / Reject + Chat with Specific Customer) */}
              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">
                    Booking Requests
                  </h3>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    {recentBookings.filter((b) => b.status === 'pending').length} pending
                  </span>
                </div>

                {recentBookings.length === 0 ? (
                  <p className="text-xs text-slate-400">No requests yet.</p>
                ) : (
                  recentBookings.map((b) => (
                    <div
                      key={b.id}
                      className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2.5 text-xs"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="font-bold text-slate-900">
                            {b.customerName || 'Household Customer'}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {b.date} • {b.slot} • {b.area || 'Ghaziabad'}
                          </p>
                          <p className="text-[11px] font-bold text-emerald-700 mt-0.5">
                            Your payout: ₹{b.workerEarns} (88%)
                          </p>
                        </div>

                        {b.status === 'accepted' && (
                          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            Accepted ✓
                          </span>
                        )}
                        {b.status === 'rejected' && (
                          <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            Rejected
                          </span>
                        )}
                        {b.status === 'pending' && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                            Pending
                          </span>
                        )}
                      </div>

                      {b.status === 'pending' && (
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleBookingDecision(b.id, 'rejected')}
                            className="flex-1 py-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 font-bold text-xs transition"
                          >
                            Reject
                          </button>
                          <button
                            type="button"
                            onClick={() => handleBookingDecision(b.id, 'accepted')}
                            className="flex-1 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition"
                          >
                            Accept
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => openChat(activeWorker, b.customerName || 'Household Customer')}
                        className="w-full py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Chat with {b.customerName || 'Customer'}
                      </button>
                    </div>
                  ))
                )}
              </div>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2.5">
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Rate Household (Mutual Trust)</h3>
                  {recentBookings.map((b) => (
                    <div key={b.id} className="flex justify-between items-center bg-slate-50 rounded-xl p-3 text-xs">
                      <div>
                        <p className="font-bold text-slate-800">{b.customerName || 'Household'} • {b.date}</p>
                        <p className="text-[11px] text-slate-500">
                          Current score: ★ {customerRating.score} ({customerRating.count})
                        </p>
                      </div>
                      {b.customerRated ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full">
                          Rated ✓
                        </span>
                      ) : (
                        <button
                          onClick={() => setRatingTarget({ bookingId: b.id, type: 'workerToCustomer', name: b.customerName || 'Household Customer' })}
                          className="text-[11px] font-bold bg-emerald-700 text-white px-3 py-1.5 rounded-lg"
                        >
                          Rate Customer
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2.5">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Recent Customer Reviews</h3>
                {activeWorker.reviews.map((rev, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-slate-800">{rev.user} <span className="font-normal text-slate-400">• {rev.area}</span></span>
                      <span className="font-bold text-emerald-700">★ {rev.rating}.0</span>
                    </div>
                    <p className="text-xs text-slate-600">{rev.text}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => showToast('Emergency SOS alert sent with live location.')}
                className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <AlertTriangle className="w-4 h-4" /> Safety SOS Check-in
              </button>
            </div>
          )}

          {/* ITI ASSESSOR VIEW */}
          {authRole === 'assessor' && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                <h2 className="text-sm font-bold text-emerald-900">ITI Practical Skill Verification</h2>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Assess workers practically to upgrade their batch (Neptune → Prime → Audition → Vanguard).
                </p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">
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
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="capitalize font-semibold text-slate-700">{key}</span>
                      <span className="font-bold text-emerald-700">{checklist[key]}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={checklist[key]}
                      onChange={(e) => setChecklist({ ...checklist, [key]: Number(e.target.value) })}
                      className="w-full accent-emerald-700"
                    />
                  </div>
                ))}

                <div className="bg-emerald-50 rounded-xl p-3 flex justify-between items-center text-xs">
                  <span className="text-emerald-900 font-medium">Average (Pass: 7.0+)</span>
                  <span className="font-extrabold text-emerald-800 text-sm">{avgChecklistScore} / 10</span>
                </div>

                <button
                  onClick={() => handlePassAssessment(pendingWorker.id)}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition"
                >
                  Approve & Upgrade Worker Level
                </button>
              </div>
            </div>
          )}

          {/* ADMIN VIEW */}
          {authRole === 'admin' && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900">Hello, Admin</h2>
                <p className="text-xs text-slate-500 mt-0.5">SaathiSeva Platform Overview</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-800 text-white rounded-2xl p-4 shadow-sm">
                  <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Commission (12%)
                  </p>
                  <p className="text-xl font-extrabold mt-1">₹{totalCommission.toLocaleString()}</p>
                </div>
                <div className="bg-emerald-600 text-white rounded-2xl p-4 shadow-sm">
                  <p className="text-[11px] text-emerald-50">Total Bookings</p>
                  <p className="text-xl font-extrabold mt-1">₹{totalBookingValue.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>Commission Split</span>
                  <span className="text-emerald-700">{verifiedCount}/{workers.length} Level 2+</span>
                </div>
                <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-slate-100">
                  <div className="bg-emerald-700 h-full" style={{ width: '88%' }} />
                  <div className="bg-emerald-300 h-full" style={{ width: '12%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>88% Direct to Worker</span>
                  <span>12% Platform Fee</span>
                </div>
              </div>

              {recentBookings.length > 0 && (
                <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">Recent Pre-Bookings</h3>
                  {recentBookings.map((b) => (
                    <div key={b.id} className="flex justify-between items-center text-xs py-1.5 border-b last:border-0 border-slate-100">
                      <div>
                        <p className="font-bold text-slate-800">{b.name} ↔ {b.customerName || 'Customer'}</p>
                        <p className="text-[11px] text-slate-400">{b.date} • {b.slot} • {b.status}</p>
                      </div>
                      <span className="font-bold text-emerald-700">₹{b.rate}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Bottom Navigation — Only Shows Logged-In Role + Log Out */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md sm:rounded-b-[36px] bg-white border-t border-slate-100 px-3 py-2 flex items-center justify-around z-30">
          {authRole === 'customer' && (
            <button
              onClick={() => setRole('customer')}
              className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700"
            >
              <Search className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">Explore</span>
            </button>
          )}

          {authRole === 'worker' && (
            <button
              onClick={() => setRole('worker')}
              className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700"
            >
              <Briefcase className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">Worker</span>
            </button>
          )}

          {authRole === 'assessor' && (
            <button
              onClick={() => setRole('assessor')}
              className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700"
            >
              <ClipboardCheck className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">ITI Verify</span>
            </button>
          )}

          {authRole === 'admin' && (
            <button
              onClick={() => setRole('admin')}
              className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700"
            >
              <Menu className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">Admin</span>
            </button>
          )}

          <button
            onClick={() => handleLogout('splash')}
            className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-slate-400 hover:text-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-0.5">Log Out</span>
          </button>
        </nav>

        {/* Direct Chatbox Modal — Per-Customer Thread */}
        {chatWorker && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 z-50">
            <div className="bg-white w-full max-w-md h-[88vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl flex flex-col shadow-2xl overflow-hidden">
              <div className="bg-emerald-800 text-white px-4 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
                    {authRole === 'worker'
                      ? chatCustomerName.slice(0, 2).toUpperCase()
                      : chatWorker.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm truncate">
                      {authRole === 'worker' ? chatCustomerName : chatWorker.name}
                    </h3>
                    <p className="text-[10px] text-emerald-200 truncate">
                      {authRole === 'worker' ? 'Booking Request Chat' : chatWorker.trade} • AI Translator Enabled
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (isRecording) {
                      clearInterval(recordTimerRef.current);
                      setIsRecording(false);
                      setRecordingSeconds(0);
                    }
                    setChatWorker(null);
                  }}
                  className="p-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-emerald-50 border-b border-emerald-100 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-emerald-800">
                  Sending as: {chatSender === 'worker' ? 'Worker' : chatCustomerName}
                </span>

                <select
                  value={translateTargetLang}
                  onChange={(e) => {
                    setTranslateTargetLang(e.target.value);
                    setTranslatedTexts({});
                  }}
                  className="text-[10px] font-bold bg-white border border-emerald-200 text-emerald-800 rounded-md px-2 py-1 focus:outline-none"
                >
                  <option value="hi">AI → हिंदी (Hindi)</option>
                  <option value="en">AI → English</option>
                  <option value="bn">AI → বাংলা (Bengali)</option>
                  <option value="mr">AI → मराठी (Marathi)</option>
                  <option value="ta">AI → தமிழ் (Tamil)</option>
                </select>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
                {(messagesByWorker[activeThreadKey] || []).map((msg) => {
                  const isMine = msg.sender === chatSender;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                      <span className="text-[9px] font-bold text-slate-400 mb-0.5 px-1">
                        {msg.sender === 'customer' ? chatCustomerName : chatWorker.name}
                      </span>
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                          isMine
                            ? 'bg-emerald-700 text-white rounded-br-sm'
                            : 'bg-white text-slate-800 border border-slate-100 rounded-bl-sm'
                        }`}
                      >
                        {msg.type === 'text' && (
                          <div className="space-y-1.5">
                            <p className="leading-relaxed">{msg.text}</p>
                            {translatedTexts[msg.id] && (
                              <p
                                className={`text-[11px] leading-relaxed pt-1.5 border-t ${
                                  isMine
                                    ? 'border-emerald-500/50 text-emerald-50 italic'
                                    : 'border-slate-200 text-emerald-800 italic'
                                }`}
                              >
                                {translatedTexts[msg.id]}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => handleTranslateMessage(msg)}
                              disabled={translatingId === msg.id}
                              className={`text-[10px] font-bold underline underline-offset-2 flex items-center gap-1 ${
                                isMine ? 'text-emerald-200 hover:text-white' : 'text-emerald-700 hover:text-emerald-900'
                              }`}
                            >
                              <Globe className="w-3 h-3" />
                              {translatingId === msg.id
                                ? 'Translating...'
                                : translatedTexts[msg.id]
                                ? 'Hide translation'
                                : `Translate to ${translateTargetLang.toUpperCase()}`}
                            </button>
                          </div>
                        )}

                        {msg.type === 'image' && (
                          <div className="space-y-1">
                            <img
                              src={msg.imageUrl}
                              alt={msg.fileName || 'Sent attachment'}
                              className="rounded-xl max-h-48 w-full object-cover border border-black/10"
                            />
                            {msg.fileName && (
                              <p className={`text-[10px] truncate ${isMine ? 'text-emerald-100' : 'text-slate-400'}`}>
                                {msg.fileName}
                              </p>
                            )}
                          </div>
                        )}

                        {msg.type === 'voice' && (
                          <button
                            type="button"
                            onClick={() => togglePlayVoice(msg.id)}
                            className="flex items-center gap-2.5 min-w-[160px]"
                          >
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                                isMine ? 'bg-white text-emerald-800' : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {playingVoiceId === msg.id ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                            </div>
                            <div className="flex items-center gap-0.5 flex-1">
                              {[10, 16, 8, 18, 12, 14, 9, 17, 11].map((h, i) => (
                                <span
                                  key={i}
                                  className={`w-1 rounded-full ${isMine ? 'bg-emerald-200' : 'bg-emerald-600/60'} ${
                                    playingVoiceId === msg.id ? 'animate-pulse' : ''
                                  }`}
                                  style={{ height: `${h}px` }}
                                />
                              ))}
                            </div>
                            <span className={`text-[10px] font-bold ${isMine ? 'text-emerald-100' : 'text-slate-500'}`}>
                              {msg.duration}
                            </span>
                          </button>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-400 mt-0.5 px-1">{msg.time}</span>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImagePick}
                className="hidden"
              />

              <form onSubmit={handleSendText} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition shrink-0"
                  title="Send Image"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>

                {isRecording ? (
                  <div className="flex-1 bg-red-50 border border-red-200 text-red-700 rounded-full px-4 py-2 text-xs font-bold flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                      Recording voice note...
                    </span>
                    <span>0:{recordingSeconds < 10 ? '0' : ''}{recordingSeconds}</span>
                  </div>
                ) : (
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                )}

                {chatInput.trim() && !isRecording ? (
                  <button
                    type="submit"
                    className="p-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white transition shrink-0"
                    title="Send Message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={toggleVoiceRecording}
                    className={`p-2.5 rounded-full transition shrink-0 ${
                      isRecording
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                    }`}
                    title={isRecording ? 'Stop & Send Voice Note' : 'Record Voice Note'}
                  >
                    {isRecording ? <Square className="w-4 h-4 fill-white" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Worker Profile & Previous Reviews Modal */}
        {profileWorker && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl max-h-[88vh] overflow-y-auto">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 ${
                    profileWorker.isTeam ? 'bg-emerald-900' : 'bg-emerald-700'
                  }`}>
                    {profileWorker.initials}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{profileWorker.name}</h3>
                    <p className="text-xs text-slate-500">{profileWorker.trade} • {profileWorker.itiId}</p>
                    <div className="mt-1">{renderBadge(profileWorker.level)}</div>
                  </div>
                </div>
                <button
                  onClick={() => setProfileWorker(null)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-3.5 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-[10px] font-bold text-emerald-700 uppercase">Residential Area</p>
                  <p className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                    {profileWorker.area}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-700 uppercase">Experience</p>
                  <p className="font-semibold text-slate-800 mt-0.5">{profileWorker.experience}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-700 uppercase">Languages</p>
                  <p className="font-semibold text-slate-800 mt-0.5">{profileWorker.languages}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-700 uppercase">Jobs Completed</p>
                  <p className="font-semibold text-slate-800 mt-0.5">{profileWorker.completedJobs} verified jobs</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Previous Reviews</h4>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" /> {profileWorker.rating}
                  </span>
                </div>

                <div className="space-y-2">
                  {profileWorker.reviews.map((rev, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-3 space-y-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="font-bold text-slate-800">
                          {rev.user} <span className="font-normal text-slate-400">• {rev.area}</span>
                        </span>
                        <span className="font-bold text-emerald-700">★ {rev.rating}.0</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const w = profileWorker;
                    setProfileWorker(null);
                    openChat(w, 'Household Customer');
                  }}
                  className="flex-1 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold py-3 rounded-xl text-xs hover:bg-emerald-100 transition flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" /> Message
                </button>
                <button
                  onClick={() => {
                    const w = profileWorker;
                    setProfileWorker(null);
                    openBookingModal(w);
                  }}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-xs shadow-md transition"
                >
                  Book Slot • ₹{profileWorker.rate}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Pre-Booking Modal */}
        {selectedWorker && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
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
                    <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                      Team of {selectedWorker.teamSize}: {selectedWorker.members.join(' & ')}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-emerald-700" /> Select Upcoming Date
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
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        <span className={`text-[10px] font-semibold ${active ? 'text-emerald-100' : 'text-slate-400'}`}>
                          {d.dayName}
                        </span>
                        <span className="text-xs font-extrabold mt-0.5">{d.dateLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-700" /> Available Slots
                  </p>
                  <span className="text-[10px] font-bold text-emerald-700">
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
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-emerald-50/70 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        <span>{slot}</span>
                        <span className={`text-[9px] font-bold mt-0.5 ${booked ? 'text-slate-400' : active ? 'text-emerald-100' : 'text-emerald-700'}`}>
                          {booked ? 'Booked' : 'Available'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    {selectedWorker.isTeam ? 'Team Earnings (88%)' : 'Worker Earnings (88%)'}
                  </span>
                  <span className="font-bold text-emerald-800">
                    ₹{selectedWorker.rate - Math.round(selectedWorker.rate * PLATFORM_FEE_RATE)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Platform Commission (12%)</span>
                  <span className="text-emerald-700 font-bold">
                    ₹{Math.round(selectedWorker.rate * PLATFORM_FEE_RATE)}
                  </span>
                </div>
                <div className="border-t border-emerald-100 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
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
                  className="flex-1 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white text-xs font-bold shadow-md transition"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dual-Way Rating Modal */}
        {ratingTarget && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {ratingTarget.type === 'customerToWorker' ? 'Rate Skilled Worker' : 'Rate Household'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {ratingTarget.type === 'customerToWorker'
                      ? `How was your service with ${ratingTarget.name}?`
                      : `Rate ${ratingTarget.name}'s behavior, safety & timely payment`}
                  </p>
                </div>
                <button onClick={() => setRatingTarget(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-500">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingStars(star)}
                    className="p-1 transition active:scale-90"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= ratingStars ? 'text-emerald-600 fill-emerald-600' : 'text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={ratingComment}
                onChange={(e) => setRatingComment(e.target.value)}
                placeholder={
                  ratingTarget.type === 'customerToWorker'
                    ? 'Share feedback on skill, punctuality & cleanliness...'
                    : 'Share feedback on respect, safe workspace & payment...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />

              <button
                onClick={handleSubmitRating}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm shadow-md transition"
              >
                Submit {ratingStars}★ Rating
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}