import React, { useState, useRef, useEffect } from 'react';
import {
  Star, MapPin, Wallet,
  CheckCircle2, Globe, Search, Clock, CalendarDays,
  Award, Users, ClipboardCheck, LayoutDashboard,
  Briefcase, X, LogOut,
  TrendingUp, AlertTriangle, Bell, ChevronRight,
  Check, Menu, MessageSquare, Send, Image as ImageIcon,
  Mic, Square, Play, Pause, Banknote, Smartphone,
  Download, Share2, ShieldCheck
} from 'lucide-react';

const HardHatIcon = ({ color = '#16a34a', className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 33C28 40 42 42 49 36L47 32C41 36 31 35 28 31L24 33Z"
      fill="#64748b"
      stroke="#0f172a"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M11 28C11 15 21 6 33 6C45 6 53 14 54 27L52 29L12 29L11 28Z"
      fill={color}
      stroke="#0f172a"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M23 9C27 7.5 31 7 35 7.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    <path d="M26 14C32 10 41 10 47 14" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    <path d="M20 17C24 13 29 10 34 8" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M4 28C16 26 42 26 60 31C61 33 58 35 52 34C36 32 16 32 5 31C3 30.5 3 29 4 28Z"
      fill={color}
      stroke="#0f172a"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="29" y="21" width="9" height="6" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
  </svg>
);

const INITIAL_WORKERS = [
  // Electricians (4)
  {
    id: 1, name: "Rajesh Kumar", initials: "RK", trade: "Electrician", rate: 500, distance: "1.2 km", rating: 4.8, level: 1, itiId: "ID-VER-1021", matchScore: 86, jobsValue: 4200, completedJobs: 7,
    area: "Vaishali Sec-4, Ghaziabad", experience: "3 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Nitin G.", area: "Vaishali Sec-3", rating: 5, text: "Installed ceiling fans and fixed a loose switchboard neatly." },
      { user: "Asha D.", area: "Vasundhara", rating: 4, text: "Polite and on time." }
    ]
  },
  {
    id: 2, name: "Amit Verma", initials: "AV", trade: "Electrician", rate: 500, distance: "1.8 km", rating: 4.9, level: 4, itiId: "ITI-UP-2024-8821", matchScore: 97, jobsValue: 18400, completedJobs: 31,
    area: "Indirapuram, Ghaziabad", experience: "6 yrs exp", languages: "Hindi, English",
    reviews: [
      { user: "Ritu M.", area: "Vaishali Sec-4", rating: 5, text: "Fixed our MCB board quickly and explained everything clearly." },
      { user: "Sandeep K.", area: "Indirapuram", rating: 5, text: "Very punctual, neat wiring work, and fair pricing." }
    ]
  },
  {
    id: 18, name: "Mahesh Tiwari", initials: "MT", trade: "Electrician", rate: 500, distance: "2.4 km", rating: 4.7, level: 2, itiId: "ITI-UP-2024-9011", matchScore: 91, jobsValue: 12100, completedJobs: 22,
    area: "Kaushambi, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [{ user: "Vikas R.", area: "Kaushambi", rating: 5, text: "Installed inverter wiring cleanly." }]
  },
  {
    id: 19, name: "Sanjay Mishra", initials: "SM", trade: "Electrician", rate: 500, distance: "3.1 km", rating: 4.8, level: 3, itiId: "ITI-UP-2023-6230", matchScore: 93, jobsValue: 20400, completedJobs: 39,
    area: "Vasundhara Sec-6, Ghaziabad", experience: "7 yrs exp", languages: "Hindi",
    reviews: [{ user: "Pooja S.", area: "Vasundhara", rating: 5, text: "Fast short-circuit diagnosis and safe repair." }]
  },
  // Plumbers (4)
  {
    id: 3, name: "Suresh Pal", initials: "SP", trade: "Plumber", rate: 450, distance: "1.0 km", rating: 4.7, level: 3, itiId: "ITI-UP-2023-4109", matchScore: 94, jobsValue: 21500, completedJobs: 51,
    area: "Kaushambi, Ghaziabad", experience: "8 yrs exp", languages: "Hindi",
    reviews: [
      { user: "Manish T.", area: "Kaushambi", rating: 5, text: "Solved a stubborn bathroom leak in 20 minutes." },
      { user: "Seema B.", area: "Vaishali Sec-1", rating: 4, text: "Clean geyser fitting and transparent rates." }
    ]
  },
  {
    id: 4, name: "Vikram Yadav", initials: "VY", trade: "Plumber", rate: 450, distance: "1.9 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-5532", matchScore: 89, jobsValue: 11200, completedJobs: 23,
    area: "Vasundhara Sec-12, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [{ user: "Deepa N.", area: "Vasundhara", rating: 5, text: "Replaced kitchen sink tap and checked all joints for leaks." }]
  },
  {
    id: 20, name: "Dinesh Rawat", initials: "DR", trade: "Plumber", rate: 450, distance: "0.7 km", rating: 4.5, level: 1, itiId: "ID-VER-2045", matchScore: 84, jobsValue: 5400, completedJobs: 11,
    area: "Vaishali Sec-5, Ghaziabad", experience: "3 yrs exp", languages: "Hindi",
    reviews: [{ user: "Rohan P.", area: "Vaishali Sec-5", rating: 5, text: "Quick tap repair at a fair price." }]
  },
  {
    id: 21, name: "Harish Chandra", initials: "HC", trade: "Plumber", rate: 450, distance: "2.8 km", rating: 4.9, level: 4, itiId: "ITI-UP-2022-1182", matchScore: 96, jobsValue: 33200, completedJobs: 64,
    area: "Indirapuram, Ghaziabad", experience: "10 yrs exp", languages: "Hindi",
    reviews: [{ user: "Meenal K.", area: "Indirapuram", rating: 5, text: "Complete bathroom pipeline upgrade done neatly." }]
  },
  // Cooks (4)
  {
    id: 5, name: "Sunita Devi", initials: "SD", trade: "Cook", rate: 400, distance: "0.8 km", rating: 4.9, level: 2, itiId: "ITI-UP-2024-1190", matchScore: 96, jobsValue: 18500, completedJobs: 42,
    area: "Vaishali Sec-2, Ghaziabad", experience: "7 yrs exp", languages: "Hindi",
    reviews: [{ user: "Priya K.", area: "Vaishali Sec-2", rating: 5, text: "Hygienic North Indian cooking and always leaves the kitchen spotless." }]
  },
  {
    id: 6, name: "Pooja Gupta", initials: "PG", trade: "Cook", rate: 400, distance: "1.5 km", rating: 4.7, level: 1, itiId: "ID-VER-3012", matchScore: 90, jobsValue: 9600, completedJobs: 19,
    area: "Indirapuram, Ghaziabad", experience: "4 yrs exp", languages: "Hindi",
    reviews: [{ user: "Neha R.", area: "Indirapuram", rating: 5, text: "Makes delicious tiffin meals with less oil." }]
  },
  {
    id: 22, name: "Geeta Joshi", initials: "GJ", trade: "Cook", rate: 400, distance: "2.1 km", rating: 4.8, level: 3, itiId: "ITI-UP-2023-4481", matchScore: 94, jobsValue: 21000, completedJobs: 45,
    area: "Kaushambi, Ghaziabad", experience: "8 yrs exp", languages: "Hindi",
    reviews: [{ user: "Anuj M.", area: "Kaushambi", rating: 5, text: "Great South and North Indian dishes for family gatherings." }]
  },
  {
    id: 23, name: "Savita Sharma", initials: "SS", trade: "Cook", rate: 400, distance: "3.0 km", rating: 4.9, level: 4, itiId: "ITI-UP-2022-8870", matchScore: 97, jobsValue: 30200, completedJobs: 61,
    area: "Vasundhara Sec-10, Ghaziabad", experience: "11 yrs exp", languages: "Hindi, English",
    reviews: [{ user: "Shalini B.", area: "Vasundhara", rating: 5, text: "Very hygienic, punctual, and amazing healthy meals." }]
  },
  // Cleaners + Team (4)
  {
    id: 7, name: "Meena Sharma", initials: "MS", trade: "Cleaner", rate: 350, distance: "0.5 km", rating: 4.8, level: 3, itiId: "ITI-UP-2023-2044", matchScore: 96, jobsValue: 26400, completedJobs: 68,
    area: "Vaishali Sec-5, Ghaziabad", experience: "6 yrs exp", languages: "Hindi",
    reviews: [{ user: "Swati M.", area: "Vaishali Sec-5", rating: 5, text: "Deep cleaned the kitchen and balcony thoroughly." }]
  },
  {
    id: 8, name: "Rekha Kumari", initials: "RK", trade: "Cleaner", rate: 350, distance: "1.4 km", rating: 4.6, level: 2, itiId: "ITI-UP-2024-7741", matchScore: 88, jobsValue: 8100, completedJobs: 21,
    area: "Vasundhara Sec-15, Ghaziabad", experience: "4 yrs exp", languages: "Hindi",
    reviews: [{ user: "Anita S.", area: "Vasundhara", rating: 5, text: "Did a great job on bathroom descaling and windows." }]
  },
  {
    id: 24, name: "Kiran Bala", initials: "KB", trade: "Cleaner", rate: 350, distance: "1.1 km", rating: 4.6, level: 1, itiId: "ID-VER-4099", matchScore: 85, jobsValue: 4900, completedJobs: 12,
    area: "Kaushambi, Ghaziabad", experience: "2 yrs exp", languages: "Hindi",
    reviews: [{ user: "Ravi T.", area: "Kaushambi", rating: 5, text: "Very sincere and thorough dusting." }]
  },
  {
    id: 17, name: "Meena & Rekha Crew", initials: "2H", trade: "Cleaner", rate: 650, distance: "0.9 km", rating: 4.9, level: 4, itiId: "2x ITI Verified", isTeam: true, teamSize: 2, members: ["Meena Sharma", "Rekha Kumari"], matchScore: 95, jobsValue: 22400, completedJobs: 29,
    area: "Vaishali & Vasundhara, GZB", experience: "6+ yrs team exp", languages: "Hindi",
    reviews: [{ user: "Shruti A.", area: "Indirapuram", rating: 5, text: "Booked the 2-person crew for our 3BHK move-in clean. Finished in 3 hours!" }]
  },
  // Caregivers (4)
  {
    id: 9, name: "Kavita Nair", initials: "KN", trade: "Caregiver", rate: 650, distance: "1.3 km", rating: 4.9, level: 3, itiId: "ITI-HC-2023-903", matchScore: 97, jobsValue: 32400, completedJobs: 46,
    area: "Indirapuram, Ghaziabad", experience: "9 yrs exp", languages: "Hindi, English, Malayalam",
    reviews: [{ user: "Dr. Meera R.", area: "Indirapuram", rating: 5, text: "Took wonderful care of my mother post-surgery. Very patient." }]
  },
  {
    id: 10, name: "Neha Rawat", initials: "NR", trade: "Caregiver", rate: 650, distance: "2.0 km", rating: 4.8, level: 2, itiId: "ITI-HC-2024-412", matchScore: 91, jobsValue: 14900, completedJobs: 22,
    area: "Raj Nagar Ext, Ghaziabad", experience: "4 yrs exp", languages: "Hindi, English",
    reviews: [{ user: "Sunil D.", area: "Raj Nagar Ext", rating: 5, text: "Gentle and attentive with senior citizens." }]
  },
  {
    id: 25, name: "Anjali Singh", initials: "AS", trade: "Caregiver", rate: 650, distance: "1.6 km", rating: 4.7, level: 1, itiId: "ID-VER-5120", matchScore: 86, jobsValue: 6100, completedJobs: 9,
    area: "Vaishali Sec-3, Ghaziabad", experience: "2 yrs exp", languages: "Hindi",
    reviews: [{ user: "Poonam G.", area: "Vaishali Sec-3", rating: 5, text: "Kind and reliable elder care helper." }]
  },
  {
    id: 26, name: "Seema Verma", initials: "SV", trade: "Caregiver", rate: 650, distance: "2.5 km", rating: 4.9, level: 4, itiId: "ITI-HC-2022-774", matchScore: 98, jobsValue: 38900, completedJobs: 59,
    area: "Indirapuram, Ghaziabad", experience: "10 yrs exp", languages: "Hindi, English",
    reviews: [{ user: "Col. Ajay V.", area: "Indirapuram", rating: 5, text: "Certified patient care specialist. Highly dependable." }]
  },
  // Carpenters + Team (4)
  {
    id: 16, name: "Sharma & Vishwakarma", initials: "2C", trade: "Carpenter", rate: 950, distance: "1.4 km", rating: 4.9, level: 4, itiId: "2x ITI Verified", isTeam: true, teamSize: 2, members: ["Ramesh Vishwakarma", "Manoj Sharma"], matchScore: 96, jobsValue: 41200, completedJobs: 38,
    area: "Indirapuram & Vaishali, GZB", experience: "10+ yrs team exp", languages: "Hindi",
    reviews: [{ user: "Pankaj M.", area: "Indirapuram", rating: 5, text: "Assembled our entire wardrobe and bed in one afternoon!" }]
  },
  {
    id: 11, name: "Ramesh Vishwakarma", initials: "RV", trade: "Carpenter", rate: 550, distance: "1.6 km", rating: 4.8, level: 2, itiId: "ITI-UP-2024-6620", matchScore: 92, jobsValue: 15900, completedJobs: 31,
    area: "Vaishali Sec-6, Ghaziabad", experience: "7 yrs exp", languages: "Hindi",
    reviews: [{ user: "Tarun B.", area: "Vaishali Sec-6", rating: 5, text: "Fixed sagging modular kitchen hinges perfectly." }]
  },
  {
    id: 12, name: "Manoj Sharma", initials: "MS", trade: "Carpenter", rate: 550, distance: "1.1 km", rating: 4.9, level: 3, itiId: "ITI-UP-2022-1984", matchScore: 95, jobsValue: 28400, completedJobs: 57,
    area: "Indirapuram, Ghaziabad", experience: "11 yrs exp", languages: "Hindi",
    reviews: [{ user: "Sanjay R.", area: "Indirapuram", rating: 5, text: "Master craftsman—repaired our main teak door lock cleanly." }]
  },
  {
    id: 27, name: "Pawan Saini", initials: "PS", trade: "Carpenter", rate: 550, distance: "2.2 km", rating: 4.6, level: 1, itiId: "ID-VER-6104", matchScore: 84, jobsValue: 5300, completedJobs: 10,
    area: "Vasundhara Sec-2, Ghaziabad", experience: "3 yrs exp", languages: "Hindi",
    reviews: [{ user: "Gaurav D.", area: "Vasundhara", rating: 4, text: "Good door latch installation." }]
  },
  // AC & Appliance (4)
  {
    id: 14, name: "Deepak Singh", initials: "DS", trade: "AC & Appliance", rate: 600, distance: "2.3 km", rating: 4.9, level: 3, itiId: "ITI-UP-2022-3318", matchScore: 95, jobsValue: 29100, completedJobs: 54,
    area: "Crossings Republik, Ghaziabad", experience: "8 yrs exp", languages: "Hindi, English",
    reviews: [{ user: "Abhishek N.", area: "Crossings Republik", rating: 5, text: "Foam-jet AC service made cooling like new again." }]
  },
  {
    id: 15, name: "Arjun Chauhan", initials: "AC", trade: "AC & Appliance", rate: 600, distance: "1.7 km", rating: 4.7, level: 1, itiId: "ID-VER-7109", matchScore: 90, jobsValue: 12800, completedJobs: 24,
    area: "Vasundhara Sec-9, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [{ user: "Kunal M.", area: "Vasundhara", rating: 5, text: "Fixed our washing machine drain pump on the first visit." }]
  },
  {
    id: 28, name: "Rohit Kashyap", initials: "RK", trade: "AC & Appliance", rate: 600, distance: "1.2 km", rating: 4.8, level: 2, itiId: "ITI-UP-2024-8210", matchScore: 92, jobsValue: 14200, completedJobs: 28,
    area: "Indirapuram, Ghaziabad", experience: "5 yrs exp", languages: "Hindi",
    reviews: [{ user: "Sonia L.", area: "Indirapuram", rating: 5, text: "Quick refrigerator cooling issue fix." }]
  },
  {
    id: 29, name: "Vinod Tomar", initials: "VT", trade: "AC & Appliance", rate: 600, distance: "2.9 km", rating: 4.9, level: 4, itiId: "ITI-UP-2022-4490", matchScore: 97, jobsValue: 35600, completedJobs: 63,
    area: "Kaushambi, Ghaziabad", experience: "9 yrs exp", languages: "Hindi, English",
    reviews: [{ user: "Nikhil B.", area: "Kaushambi", rating: 5, text: "Expert split AC installation and gas check." }]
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

const BATCHES = [
  { id: 'neptune', title: 'Neptune', subtitle: 'Level 1 • Base Rate', level: 1, color: '#16a34a', pillBg: 'bg-green-600 text-white border-green-600' },
  { id: 'prime', title: 'Prime', subtitle: 'Level 2 • +5% Level Bonus', level: 2, color: '#eab308', pillBg: 'bg-yellow-500 text-slate-900 border-yellow-500' },
  { id: 'audition', title: 'Audition', subtitle: 'Level 3 • +10% Level Bonus', level: 3, color: '#f97316', pillBg: 'bg-orange-500 text-white border-orange-500' },
  { id: 'vanguard', title: 'Vanguard', subtitle: 'Level 4 • +15% Level Bonus', level: 4, color: '#dc2626', pillBg: 'bg-red-600 text-white border-red-600' }
];

const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:30 PM", "3:30 PM", "5:30 PM"];
const PLATFORM_FEE_RATE = 0.12;
const PER_KM_CHARGE = 20;

const calculatePrice = (worker) => {
  const distanceKm = parseFloat(worker.distance) || 1;
  const levelMultiplier = 1 + (worker.level - 1) * 0.05;
  const levelAdjustedBase = Math.round(worker.rate * levelMultiplier);
  const distanceCharge = Math.round(distanceKm * PER_KM_CHARGE);
  const total = levelAdjustedBase + distanceCharge;
  return { base: worker.rate, levelAdjustedBase, levelBonus: levelAdjustedBase - worker.rate, distanceKm, distanceCharge, total };
};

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
  const [authScreen, setAuthScreen] = useState('splash');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authRole, setAuthRole] = useState(null);
  const [loginInput, setLoginInput] = useState('');
  const [selectedLoginRole, setSelectedLoginRole] = useState('customer');

  const [role, setRole] = useState('customer');
  const [customerTab, setCustomerTab] = useState('explore'); // explore | bookings
  const [lang, setLang] = useState('en');
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrade, setSelectedTrade] = useState(null); // null = show category icon grid first
  const [selectedBatch, setSelectedBatch] = useState('All');

  // Worker 4-Tab Dashboard State
  const [workerTab, setWorkerTab] = useState('work'); // work | iti | earnings | badges
  const [workerOnline, setWorkerOnline] = useState(true);
  const [earningsPeriod, setEarningsPeriod] = useState('daily'); // daily | monthly
  const [itiSlotTrade, setItiSlotTrade] = useState('Electrician');
  const [itiSlotCenter, setItiSlotCenter] = useState('Govt. ITI Modinagar / Skill Hub (Sat, 10 AM)');
  const [todayTasks, setTodayTasks] = useState([
    { id: 1, time: '10:00 AM', title: 'Fan Repair (Sector 4)', done: true },
    { id: 2, time: '02:30 PM', title: 'Switchboard Wiring (Modinagar Enclave)', done: false },
    { id: 3, time: '06:00 PM', title: 'Inverter Installation (Govindpuri)', done: false }
  ]);

  const [profileWorker, setProfileWorker] = useState(null);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(UPCOMING_DATES[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState('upi');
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
      rate: 611,
      fee: 73,
      workerEarns: 538,
      date: "Today",
      dateId: UPCOMING_DATES[0].id,
      slot: "3:30 PM",
      paymentMethod: "upi",
      status: "pending",
      workerRated: false,
      customerRated: false
    },
    {
      id: 100,
      workerId: 3,
      name: "Suresh Pal",
      customerName: "Household Customer",
      area: "Kaushambi, Ghaziabad",
      trade: "Plumber",
      rate: 515,
      fee: 62,
      workerEarns: 453,
      date: "Last Week",
      slot: "11:00 AM",
      paymentMethod: "cash",
      status: "completed",
      workerRated: true,
      customerRated: true
    }
  ]);
  const [toast, setToast] = useState('');

  const [customerRating, setCustomerRating] = useState({ score: 4.9, count: 14 });
  const [ratingTarget, setRatingTarget] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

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
    setSelectedTrade(null);
    setCustomerTab('explore');
    setSearchQuery('');
    setIsLoggedIn(false);
    setAuthRole(null);
    setAuthScreen(targetScreen);
  };

  const handleBookingDecision = (bookingId, decision) => {
    setRecentBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: decision } : b))
    );
    showToast(decision === 'accepted' ? 'Booking accepted! Customer notified.' : 'Booking rejected.');
  };

  const handleCancelBooking = (booking) => {
    setRecentBookings((prev) =>
      prev.map((b) => (b.id === booking.id ? { ...b, status: 'cancelled' } : b))
    );
    if (booking.dateId && booking.slot) {
      setBookedSlots((prev) => {
        const copy = { ...prev };
        delete copy[`${booking.workerId}_${booking.dateId}_${booking.slot}`];
        return copy;
      });
    }
    showToast(`Booking with ${booking.name} has been cancelled.`);
  };

  const toggleTodayTask = (task) => {
    const nextDone = !task.done;
    setTodayTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: nextDone } : t)));
    if (nextDone) {
      showToast('Task completed! Triggered instant UPI split & rating.');
      setRatingTarget({
        bookingId: task.id,
        workerId: activeWorker.id,
        type: 'workerToCustomer',
        name: task.title
      });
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
          if (detected?.[0]?.detectedLanguage) sourceLang = detected[0].detectedLanguage;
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
        setTranslatedTexts((prev) => ({
          ...prev,
          [msg.id]: preset || `[${translateTargetLang.toUpperCase()}] ${msg.text}`
        }));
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
    appendMessage(activeThreadKey, { sender: chatSender, type: 'text', text: chatInput.trim() });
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
      recordTimerRef.current = setInterval(() => setRecordingSeconds((s) => s + 1), 1000);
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
    if (playingVoiceId === msgId) setPlayingVoiceId(null);
    else {
      setPlayingVoiceId(msgId);
      setTimeout(() => setPlayingVoiceId(null), 2500);
    }
  };

  const isSlotBooked = (workerId, dateId, slot) => Boolean(bookedSlots[`${workerId}_${dateId}_${slot}`]);

  const openBookingModal = (worker) => {
    const defaultDate = UPCOMING_DATES[0].id;
    const firstAvailable = TIME_SLOTS.find((s) => !isSlotBooked(worker.id, defaultDate, s)) || '';
    setSelectedWorker(worker);
    setSelectedDate(defaultDate);
    setSelectedSlot(firstAvailable);
    setPaymentMethod('upi');
  };

  const handleConfirmBooking = (worker) => {
    if (!selectedSlot) return;
    const pricing = calculatePrice(worker);
    const total = pricing.total;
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
      dateId: selectedDate,
      slot: selectedSlot,
      paymentMethod,
      isTeam: worker.isTeam,
      members: worker.members,
      status: 'pending',
      workerRated: false,
      customerRated: false
    };
    setRecentBookings((prev) => [bookingRecord, ...prev]);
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
              { user: "You (Household)", area: "Verified Booking", rating: ratingStars, text: ratingComment.trim() || "Great service and very punctual." },
              ...w.reviews
            ]
          };
        })
      );
      setRecentBookings((prev) => prev.map((b) => (b.id === ratingTarget.bookingId ? { ...b, workerRated: true } : b)));
      showToast(`You rated ${ratingTarget.name} ${ratingStars}★!`);
    } else {
      setCustomerRating((prev) => {
        const newCount = prev.count + 1;
        const newScore = Number((((prev.score * prev.count) + ratingStars) / newCount).toFixed(1));
        return { score: newScore, count: newCount };
      });
      setRecentBookings((prev) => prev.map((b) => (b.id === ratingTarget.bookingId ? { ...b, customerRated: true } : b)));
      showToast(`Household rated ${ratingStars}★ for safety & behavior!`);
    }
    setRatingTarget(null);
    setRatingStars(5);
    setRatingComment('');
  };

  const handlePassAssessment = (workerId) => {
    const avgScore = (checklist.skill + checklist.safety + checklist.accuracy + checklist.professionalism) / 4;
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

  const showCategoryGrid = selectedTrade === null && searchQuery.trim() === '';

  const filteredWorkers = workers
    .filter((w) => !selectedTrade || selectedTrade === 'All' || w.trade === selectedTrade)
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
  const avgChecklistScore = ((checklist.skill + checklist.safety + checklist.accuracy + checklist.professionalism) / 4).toFixed(1);

  // 1. SPLASH SCREEN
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

          <div className="relative z-10 text-center space-y-6 my-auto">
            <img
              src="/logo.webp"
              alt="NailedIt Logo"
              className="w-28 h-28 rounded-3xl object-cover mx-auto shadow-xl"
            />

            <div className="pt-4 space-y-3">
              <button
                onClick={() => setAuthScreen('login')}
                className="w-full bg-white text-emerald-800 hover:bg-emerald-50 font-bold py-3.5 rounded-xl text-sm shadow-lg transition active:scale-95"
              >
                Sign up for NailedIt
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
                  setCustomerTab('explore');
                  setSelectedTrade(null);
                  setIsLoggedIn(true);
                }}
                className="w-full text-xs font-semibold text-emerald-100 underline underline-offset-4 pt-1 hover:text-white"
              >
                Skip this step
              </button>
            </div>
          </div>

          <div className="relative z-10 text-center text-[11px] text-emerald-200/80">
            88% Direct to Workers • Pay Cash or UPI After Work
          </div>
        </div>
      </div>
    );
  }

  // 2. LOGIN SCREEN
  if (!isLoggedIn && authScreen === 'login') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[36px] bg-white shadow-2xl flex flex-col justify-between p-6">
          <div>
            <button onClick={() => setAuthScreen('splash')} className="text-xs font-semibold text-emerald-700 hover:underline mb-6 inline-flex items-center gap-1">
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
                setCustomerTab('explore');
                setSelectedTrade(null);
                setIsLoggedIn(true);
                showToast(`Signed in as ${selectedLoginRole}`);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number or Email</label>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="e.g. 98765 43210 or name@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition">
                Continue as {selectedLoginRole.charAt(0).toUpperCase() + selectedLoginRole.slice(1)}
              </button>
            </form>
          </div>
          <p className="text-center text-[11px] text-slate-400">Access is restricted strictly to your signed-in role</p>
        </div>
      </div>
    );
  }

  // 3. BOOKING CONFIRMATION SCREEN
  if (confirmedBooking && authRole === 'customer') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 sm:p-4">
        <div className="w-full max-w-md min-h-screen sm:min-h-[760px] sm:rounded-[36px] bg-white shadow-2xl flex flex-col p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-sm font-bold text-slate-900">Booking Confirmation</h2>
            <button onClick={() => setConfirmedBooking(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-700 text-white flex items-center justify-center shadow-md">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 leading-snug">Thanks, your booking request has been sent.</h3>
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
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Payment Mode</p>
                <p className="font-bold text-emerald-800 mt-0.5 inline-flex items-center gap-1.5">
                  {confirmedBooking.paymentMethod === 'cash' ? (
                    <><Banknote className="w-4 h-4" /> Pay Cash after work finished</>
                  ) : (
                    <><Smartphone className="w-4 h-4" /> Pay via UPI after work finished</>
                  )}
                </p>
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
                const target = { bookingId: confirmedBooking.id, workerId: confirmedBooking.workerId, type: 'customerToWorker', name: confirmedBooking.name };
                setConfirmedBooking(null);
                setRatingTarget(target);
              }}
              className="w-full bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs hover:bg-slate-50 transition"
            >
              ★ Rate {confirmedBooking.name}
            </button>
            <button
              onClick={() => {
                setConfirmedBooking(null);
                setCustomerTab('bookings');
              }}
              className="w-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold py-3 rounded-xl text-xs hover:bg-emerald-100 transition"
            >
              View My Bookings
            </button>
            <button
              onClick={() => {
                setConfirmedBooking(null);
                setCustomerTab('explore');
                setSelectedTrade(null);
              }}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl text-sm shadow-md transition"
            >
              Back to Explore
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. MAIN APP VIEW
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:py-4">
      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-[760px] sm:rounded-[36px] shadow-2xl flex flex-col relative overflow-hidden">

        {/* Top Header */}
        <header className="bg-emerald-800 text-white px-4 pt-5 pb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.webp"
                alt="NailedIt Logo"
                className="w-11 h-11 rounded-xl object-cover shadow-sm"
              />
              <div>
                <p className="text-[11px] text-emerald-200 leading-none">
                  {lang === 'en' ? 'Good Afternoon' : 'नमस्कार'}
                </p>
                <p className="text-xs font-semibold capitalize text-emerald-100 mt-0.5">
                  {authRole}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setLang(lang === 'en' ? 'hi' : 'en')} className="text-[11px] font-bold bg-emerald-700 hover:bg-emerald-600 px-2.5 py-1 rounded-full transition">
                {lang === 'en' ? 'हिंदी' : 'EN'}
              </button>
              <button onClick={() => showToast('All ITI verifications are up to date.')} className="p-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 transition" title="Notifications">
                <Bell className="w-4 h-4" />
              </button>
              <button onClick={() => handleLogout('splash')} className="p-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 transition" title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {authRole === 'customer' && customerTab === 'explore' && (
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
                  Your Score: {customerRating.score} ({customerRating.count})
                </span>
              </div>
            </div>
          )}
        </header>

        {/* Toast */}
        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50 p-3 bg-emerald-950 text-white text-xs font-medium rounded-2xl flex items-center gap-2 shadow-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Main Content */}
        <main className="p-4 pb-24 flex-1 overflow-y-auto space-y-5 bg-slate-50/60">

          {/* CUSTOMER / EXPLORE */}
          {authRole === 'customer' && customerTab === 'explore' && (
            showCategoryGrid ? (
              /* ── VIEW 1: Clean Green Category Icon Grid (Front Page) ── */
              <section className="space-y-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {lang === 'en' ? 'Choose a service category' : 'सेवा श्रेणी चुनें'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === 'en'
                      ? 'Tap an icon to view ITI-verified professionals'
                      : 'ITI-सत्यापित कामगार देखने के लिए आइकन पर टैप करें'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {TRADES.filter((t) => t !== 'All').map((trade) => {
                    const count = workers.filter((w) => w.trade === trade).length;
                    return (
                      <button
                        key={trade}
                        onClick={() => {
                          setSelectedTrade(trade);
                          setSelectedBatch('All');
                        }}
                        className="bg-emerald-700 hover:bg-emerald-800 border border-emerald-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition active:scale-95 flex flex-col items-center text-center gap-2"
                      >
                        <div className="w-14 h-14 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-3xl">
                          {CATEGORY_META[trade]?.emoji}
                        </div>
                        <div>
                          <p className="text-sm font-extrabold text-white">{CATEGORY_META[trade]?.label}</p>
                          <p className="text-[11px] font-semibold text-emerald-100 mt-0.5">
                            {count} {count === 1 ? 'worker' : 'workers'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              /* ── VIEW 2: Workers for the Selected Category (or Search) ── */
              <>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setSelectedTrade(null);
                      setSearchQuery('');
                      setSelectedBatch('All');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-emerald-800 hover:bg-emerald-50 shadow-sm transition active:scale-95"
                  >
                    ← Back
                  </button>
                  <div className="flex items-center gap-1.5">
                    {selectedTrade && selectedTrade !== 'All' && (
                      <span className="text-base">{CATEGORY_META[selectedTrade]?.emoji}</span>
                    )}
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {selectedTrade && selectedTrade !== 'All'
                        ? CATEGORY_META[selectedTrade]?.label
                        : 'Search Results'}
                    </h2>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                    {filteredWorkers.length}
                  </span>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                  <button
                    onClick={() => setSelectedBatch('All')}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold border shrink-0 transition ${selectedBatch === 'All' ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm' : 'bg-white text-slate-600 border-slate-200'}`}
                  >
                    All Levels
                  </button>
                  {BATCHES.map((batch) => {
                    const active = selectedBatch === batch.id;
                    return (
                      <button
                        key={batch.id}
                        onClick={() => setSelectedBatch(batch.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border shrink-0 transition ${active ? `${batch.pillBg} shadow-sm` : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'}`}
                      >
                        <HardHatIcon color={active ? '#ffffff' : batch.color} className="w-4 h-3.5" />
                        {batch.title}
                      </button>
                    );
                  })}
                </div>

                {filteredWorkers.length === 0 ? (
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center text-xs text-slate-500">
                    No professionals found matching your filter.
                  </div>
                ) : (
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
                            {list.map((worker) => {
                              const pricing = calculatePrice(worker);
                              return (
                                <div key={worker.id} className="bg-white border border-slate-100 rounded-2xl p-3.5 shadow-sm hover:shadow-md transition space-y-2.5">
                                  <div className="flex items-start gap-3">
                                    <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-xs text-white shrink-0 ${worker.isTeam ? 'bg-emerald-900' : 'bg-emerald-700'}`}>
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
                                            <span>{worker.distance} away (+₹{pricing.distanceCharge})</span>
                                            <span>•</span>
                                            <Star className="w-3 h-3 text-emerald-600 fill-emerald-600" /> {worker.rating}
                                          </p>
                                          {worker.isTeam && worker.members && (
                                            <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                                              Team of {worker.teamSize}: {worker.members.join(' + ')}
                                            </p>
                                          )}
                                        </div>
                                        <div className="text-right shrink-0">
                                          <span className="bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full inline-block">₹{pricing.total}</span>
                                          <p className="text-[9px] text-slate-400 mt-0.5">incl. distance</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <div className="flex flex-wrap items-center gap-1.5">{renderBadge(worker.level)}</div>
                                    <div className="flex items-center gap-2.5">
                                      <button onClick={() => openChat(worker, 'Household Customer')} className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition">
                                        <MessageSquare className="w-3.5 h-3.5" /> Chat
                                      </button>
                                      <button onClick={() => setProfileWorker(worker)} className="text-xs font-semibold text-slate-600 hover:text-emerald-700">Profile</button>
                                      <button onClick={() => openBookingModal(worker)} className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-0.5">
                                        Book <ChevronRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                )}
              </>
            )
          )}

          {/* CUSTOMER / MY BOOKINGS (Previous & Active + Cancel) */}
          {authRole === 'customer' && customerTab === 'bookings' && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {lang === 'en' ? 'My Bookings' : 'मेरी बुकिंग'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === 'en'
                      ? 'View active and previous bookings'
                      : 'वर्तमान और पिछली बुकिंग देखें'}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
                  {recentBookings.length} total
                </span>
              </div>

              {recentBookings.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-2xl p-6 text-center space-y-2">
                  <CalendarDays className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs font-semibold text-slate-600">No bookings yet.</p>
                  <button
                    onClick={() => {
                      setCustomerTab('explore');
                      setSelectedTrade(null);
                    }}
                    className="text-xs font-bold text-emerald-700 underline underline-offset-2"
                  >
                    Explore services
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentBookings.map((b) => {
                    const canCancel = b.status === 'pending' || b.status === 'accepted';
                    const workerObj = workers.find((x) => x.id === b.workerId);
                    return (
                      <div key={b.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-extrabold text-slate-900">{b.name}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{b.trade} • {b.area}</p>
                            <p className="text-[11px] font-semibold text-slate-700 mt-1">
                              {b.date} • {b.slot}
                            </p>
                          </div>
                          <div className="text-right shrink-0 space-y-1">
                            <p className="text-sm font-extrabold text-emerald-700">₹{b.rate}</p>
                            {b.status === 'pending' && <span className="inline-block text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Pending</span>}
                            {b.status === 'accepted' && <span className="inline-block text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Confirmed ✓</span>}
                            {b.status === 'completed' && <span className="inline-block text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">Completed</span>}
                            {b.status === 'rejected' && <span className="inline-block text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Declined</span>}
                            {b.status === 'cancelled' && <span className="inline-block text-[10px] font-bold bg-red-50 text-red-600 border border-red-200 px-2 py-0.5 rounded-full">Cancelled</span>}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                          <span className="inline-flex items-center gap-1">
                            {b.paymentMethod === 'cash' ? <Banknote className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                            {b.paymentMethod === 'cash' ? 'Pay Cash' : 'Pay UPI'}
                          </span>
                          <span>88% to worker (₹{b.workerEarns})</span>
                        </div>

                        <div className="flex gap-2 pt-1">
                          {workerObj && b.status !== 'cancelled' && (
                            <button
                              onClick={() => openChat(workerObj, b.customerName || 'Household Customer')}
                              className="flex-1 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1 transition"
                            >
                              <MessageSquare className="w-3.5 h-3.5" /> Chat
                            </button>
                          )}

                          {canCancel && (
                            <button
                              onClick={() => handleCancelBooking(b)}
                              className="flex-1 py-2 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 font-bold text-xs transition"
                            >
                              Cancel Booking
                            </button>
                          )}

                          {b.status === 'completed' && !b.workerRated && (
                            <button
                              onClick={() =>
                                setRatingTarget({
                                  bookingId: b.id,
                                  workerId: b.workerId,
                                  type: 'customerToWorker',
                                  name: b.name
                                })
                              }
                              className="flex-1 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition"
                            >
                              ★ Rate Worker
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* WORKER DASHBOARD WITH 4-TAB BLUEPRINT */}
          {authRole === 'worker' && (
            <div className="space-y-4">
              {/* Worker Profile Header Card */}
              <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center shrink-0">
                  {activeWorker.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-bold text-slate-900 truncate">{activeWorker.name}</h2>
                  <p className="text-xs text-slate-500 truncate">{activeWorker.trade} • {activeWorker.area}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">{activeWorker.itiId}</p>
                </div>
                {renderBadge(activeWorker.level)}
              </div>

              {/* TAB 1: LIVE BOOKINGS & TODAY'S WORK */}
              {workerTab === 'work' && (
                <div className="space-y-4">
                  {/* Online Toggle + SOS */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
                    <button
                      onClick={() => {
                        setWorkerOnline(!workerOnline);
                        showToast(!workerOnline ? 'You are now ONLINE for bookings.' : 'You are now OFFLINE.');
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                        workerOnline
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${workerOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                      {workerOnline ? 'ONLINE' : 'OFFLINE'}
                    </button>

                    <button
                      onClick={() => showToast('Emergency SOS alert sent with live location.')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" /> SOS
                    </button>
                  </div>

                  {/* Live Requests */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Live Requests</h3>
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        {recentBookings.filter((b) => b.status === 'pending').length} pending
                      </span>
                    </div>

                    {recentBookings.map((b) => (
                      <div key={b.id} className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2.5 text-xs">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <p className="font-bold text-slate-900">{b.customerName || 'Household Customer'}</p>
                            <p className="text-[11px] text-slate-500">{b.date} • {b.slot} • {b.area || 'Ghaziabad'}</p>
                            <p className="text-[11px] font-bold text-emerald-700 mt-0.5">
                              Earnings: ₹{b.workerEarns} (88%) • Fee: ₹{b.fee}
                            </p>
                            <p className="text-[10px] font-semibold text-slate-500 mt-0.5">
                              {b.paymentMethod === 'cash' ? 'Pay Cash after work' : 'Pay UPI after work'}
                            </p>
                          </div>
                          {b.status === 'accepted' && <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Accepted ✓</span>}
                          {b.status === 'rejected' && <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Declined</span>}
                          {b.status === 'cancelled' && <span className="text-[10px] font-bold bg-red-50 text-red-600 px-2 py-0.5 rounded-full">Cancelled</span>}
                          {b.status === 'completed' && <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">Completed</span>}
                          {b.status === 'pending' && <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Pending</span>}
                        </div>

                        {b.status === 'pending' && (
                          <div className="flex gap-2 pt-1">
                            <button onClick={() => handleBookingDecision(b.id, 'rejected')} className="flex-1 py-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 font-bold text-xs transition">
                              ✕ Decline
                            </button>
                            <button onClick={() => handleBookingDecision(b.id, 'accepted')} className="flex-1 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition">
                              ✓ Accept
                            </button>
                          </div>
                        )}

                        {b.status !== 'cancelled' && (
                          <button
                            onClick={() => openChat(activeWorker, b.customerName || 'Household Customer')}
                            className="w-full py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> Chat with {b.customerName || 'Customer'}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Today's Work Checklist */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3">
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Today's Work Checklist</h3>
                    <div className="space-y-2">
                      {todayTasks.map((task) => (
                        <button
                          key={task.id}
                          onClick={() => toggleTodayTask(task)}
                          className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left text-xs transition ${
                            task.done ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${task.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300'}`}>
                              {task.done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </span>
                            <span className={`truncate font-semibold ${task.done ? 'line-through opacity-75' : ''}`}>
                              {task.time} — {task.title}
                            </span>
                          </div>
                          {task.done && (
                            <span className="text-[9px] font-bold bg-emerald-700 text-white px-1.5 py-0.5 rounded">DONE</span>
                          )}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-500">Completing tasks triggers instant UPI split & rating modal.</p>
                  </div>
                </div>
              )}

              {/* TAB 2: ITI CERTIFICATION & UPGRADE */}
              {workerTab === 'iti' && (
                <div className="space-y-4">
                  <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-extrabold text-slate-900">Upgrade via Practical Test</h3>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">3-Step Flow</span>
                    </div>
                    <div className="space-y-2.5 text-xs">
                      <div>
                        <p className="font-bold text-slate-700 mb-1">1. Select Trade</p>
                        <select
                          value={itiSlotTrade}
                          onChange={(e) => setItiSlotTrade(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        >
                          {TRADES.filter((t) => t !== 'All').map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <p className="font-bold text-slate-700 mb-1">2. Choose Centre</p>
                        <select
                          value={itiSlotCenter}
                          onChange={(e) => setItiSlotCenter(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        >
                          <option>Govt. ITI Modinagar / Skill Hub (Sat, 10 AM)</option>
                          <option>Govt. ITI Ghaziabad Sector-11 (Mon, 11 AM)</option>
                          <option>Indirapuram Partner Skill Lab (Wed, 2 PM)</option>
                        </select>
                      </div>
                      <button
                        onClick={() => showToast(`Assessment slot booked for ${itiSlotTrade} at ${itiSlotCenter}`)}
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs shadow-sm transition"
                      >
                        3. Book Assessment Slot
                      </button>
                    </div>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-extrabold text-emerald-900">Digital ITI Scorecard</h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    </div>
                    <p className="text-xs text-emerald-800">
                      Practical Test Passed • <span className="font-extrabold">4.9/5 Quality</span> • <span className="font-extrabold">5.0/5 Safety</span>
                    </p>
                    <button
                      onClick={() => showToast(`Downloaded ${activeWorker.itiId} Digital Certificate PDF`)}
                      className="w-full bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Download className="w-4 h-4" /> Download ITI Digital Certificate
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: BILLING & EARNINGS */}
              {workerTab === 'earnings' && (
                <div className="space-y-4">
                  <div className="bg-white border border-slate-100 rounded-2xl p-1.5 flex gap-1 shadow-sm">
                    <button
                      onClick={() => setEarningsPeriod('daily')}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${earningsPeriod === 'daily' ? 'bg-emerald-700 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                      Daily Earnings
                    </button>
                    <button
                      onClick={() => setEarningsPeriod('monthly')}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${earningsPeriod === 'monthly' ? 'bg-emerald-700 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                      Monthly Earnings
                    </button>
                  </div>

                  <div className="bg-emerald-800 text-white rounded-2xl p-5 shadow-sm space-y-1">
                    <p className="text-xs text-emerald-200 font-medium">
                      {earningsPeriod === 'daily' ? "Today's Total" : "This Month"}
                    </p>
                    <p className="text-3xl font-extrabold">
                      {earningsPeriod === 'daily' ? '₹1,240' : `₹${activeWorker.jobsValue.toLocaleString()}`}
                    </p>
                    <p className="text-[11px] text-emerald-100">
                      {earningsPeriod === 'daily'
                        ? '(4 Jobs) • Instant UPI settlement'
                        : `(${activeWorker.completedJobs} Jobs completed)`}
                    </p>
                  </div>

                  <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2.5 text-xs">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Transparent 88 / 7 / 5 Split</span>
                      <span className="text-emerald-700">Every Transaction</span>
                    </div>
                    <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-100">
                      <div className="bg-emerald-700 h-full" style={{ width: '88%' }} />
                      <div className="bg-amber-400 h-full" style={{ width: '7%' }} />
                      <div className="bg-slate-400 h-full" style={{ width: '5%' }} />
                    </div>
                    <div className="space-y-1.5 pt-1 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Direct to You (88%)</span>
                        <span className="font-bold text-emerald-700">₹{Math.round((earningsPeriod === 'daily' ? 1240 : activeWorker.jobsValue) * 0.88).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Welfare Pool Contribution (7%)</span>
                        <span className="font-bold text-slate-800">₹420 (Accident & Emergency)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Year-End Patronage Dividend (Est.)</span>
                        <span className="font-bold text-emerald-700">₹2,850 (Co-op Profit Sharing)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: BADGES & CUSTOMER REVIEWS */}
              {workerTab === 'badges' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    {BATCHES.map((batch) => {
                      const unlocked = activeWorker.level >= batch.level;
                      return (
                        <div key={batch.id} className={`rounded-2xl p-3 border text-center space-y-1 ${unlocked ? 'bg-white border-emerald-200 shadow-sm' : 'bg-slate-100/70 border-slate-200 opacity-65'}`}>
                          <div className="flex justify-center">
                            <HardHatIcon color={batch.color} className="w-7 h-6" />
                          </div>
                          <p className="text-xs font-extrabold text-slate-900">{batch.title} (L{batch.level})</p>
                          <p className="text-[10px] text-slate-500">{unlocked ? 'Unlocked' : 'Locked'}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 flex items-center justify-between">
                    <span className="font-semibold">★ {activeWorker.rating} Verified Rating</span>
                    <span className="text-[11px] font-bold text-emerald-700">{activeWorker.completedJobs} jobs done</span>
                  </div>

                  <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2.5">
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">Recent Customer Reviews</h3>
                    {activeWorker.reviews.map((rev, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-xs space-y-0.5">
                        <div className="flex justify-between font-bold text-slate-800">
                          <span>{rev.user}</span>
                          <span className="text-emerald-700">★ {rev.rating}.0</span>
                        </div>
                        <p className="text-[11px] text-slate-600">“{rev.text}”</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-br from-emerald-800 to-green-900 text-white rounded-2xl p-4 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold">Shareable Work Passport</span>
                      <Award className="w-4 h-4 text-emerald-200" />
                    </div>
                    <p className="text-[11px] text-emerald-100 leading-relaxed">
                      One-tap digital card with verified work history, ratings, and ITI certificate as proof of income & skill for banks or landlords.
                    </p>
                    <button
                      onClick={() => showToast('Work Passport link copied to clipboard!')}
                      className="w-full bg-white text-emerald-900 hover:bg-emerald-50 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Share Work Passport
                    </button>
                  </div>
                </div>
              )}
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
                    <div className="w-10 h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">{pendingWorker.initials}</div>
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
                    <input type="range" min="1" max="10" value={checklist[key]} onChange={(e) => setChecklist({ ...checklist, [key]: Number(e.target.value) })} className="w-full accent-emerald-700" />
                  </div>
                ))}
                <div className="bg-emerald-50 rounded-xl p-3 flex justify-between items-center text-xs">
                  <span className="text-emerald-900 font-medium">Average (Pass: 7.0+)</span>
                  <span className="font-extrabold text-emerald-800 text-sm">{avgChecklistScore} / 10</span>
                </div>
                <button onClick={() => handlePassAssessment(pendingWorker.id)} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition">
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
                <p className="text-xs text-slate-500 mt-0.5">NailedIt Platform Overview</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-800 text-white rounded-2xl p-4 shadow-sm">
                  <p className="text-[11px] text-emerald-100 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> Commission (12%)</p>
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
                        <p className="text-[11px] text-slate-400">{b.date} • {b.slot} • {b.paymentMethod?.toUpperCase()} • {b.status}</p>
                      </div>
                      <span className="font-bold text-emerald-700">₹{b.rate}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md sm:rounded-b-[36px] bg-white border-t border-slate-100 px-2 py-2 flex items-center justify-around z-30">
          {authRole === 'customer' && (
            <>
              <button
                onClick={() => {
                  setRole('customer');
                  setCustomerTab('explore');
                  setSelectedTrade(null);
                  setSearchQuery('');
                  setSelectedBatch('All');
                }}
                className={`flex flex-col items-center justify-center py-1.5 px-4 rounded-xl transition ${customerTab === 'explore' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-400 hover:text-emerald-700'}`}
              >
                <Search className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Explore</span>
              </button>
              <button
                onClick={() => setCustomerTab('bookings')}
                className={`flex flex-col items-center justify-center py-1.5 px-4 rounded-xl transition relative ${customerTab === 'bookings' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-400 hover:text-emerald-700'}`}
              >
                <CalendarDays className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Bookings</span>
                {recentBookings.some((b) => b.status === 'pending' || b.status === 'accepted') && (
                  <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-emerald-600" />
                )}
              </button>
              <button onClick={() => handleLogout('splash')} className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-slate-400 hover:text-red-600 transition">
                <LogOut className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Log Out</span>
              </button>
            </>
          )}

          {authRole === 'worker' && (
            <>
              {[
                { id: 'work', label: "Today's Work", icon: Briefcase },
                { id: 'iti', label: 'ITI Cert', icon: ShieldCheck },
                { id: 'earnings', label: 'Earnings', icon: Wallet },
                { id: 'badges', label: 'Badges', icon: Award }
              ].map(({ id, label, icon: Icon }) => {
                const active = workerTab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setWorkerTab(id)}
                    className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition ${active ? 'text-emerald-700 bg-emerald-50' : 'text-slate-400 hover:text-emerald-700'}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[9px] font-bold mt-0.5">{label}</span>
                  </button>
                );
              })}
            </>
          )}

          {authRole === 'assessor' && (
            <>
              <button onClick={() => setRole('assessor')} className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700">
                <ClipboardCheck className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">ITI Verify</span>
              </button>
              <button onClick={() => handleLogout('splash')} className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-slate-400 hover:text-red-600 transition">
                <LogOut className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Log Out</span>
              </button>
            </>
          )}

          {authRole === 'admin' && (
            <>
              <button onClick={() => setRole('admin')} className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-emerald-700">
                <Menu className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Admin</span>
              </button>
              <button onClick={() => handleLogout('splash')} className="flex flex-col items-center justify-center py-1.5 px-4 rounded-xl text-slate-400 hover:text-red-600 transition">
                <LogOut className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">Log Out</span>
              </button>
            </>
          )}
        </nav>

        {/* Direct Chatbox Modal */}
        {chatWorker && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 z-50">
            <div className="bg-white w-full max-w-md h-[88vh] sm:h-[640px] sm:rounded-3xl rounded-t-3xl flex flex-col shadow-2xl overflow-hidden">
              <div className="bg-emerald-800 text-white px-4 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
                    {authRole === 'worker' ? chatCustomerName.slice(0, 2).toUpperCase() : chatWorker.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm truncate">{authRole === 'worker' ? chatCustomerName : chatWorker.name}</h3>
                    <p className="text-[10px] text-emerald-200 truncate">{authRole === 'worker' ? 'Booking Request Chat' : chatWorker.trade} • AI Translator Enabled</p>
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
                <span className="font-bold text-emerald-800">Sending as: {chatSender === 'worker' ? 'Worker' : chatCustomerName}</span>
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
                      <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${isMine ? 'bg-emerald-700 text-white rounded-br-sm' : 'bg-white text-slate-800 border border-slate-100 rounded-bl-sm'}`}>
                        {msg.type === 'text' && (
                          <div className="space-y-1.5">
                            <p className="leading-relaxed">{msg.text}</p>
                            {translatedTexts[msg.id] && (
                              <p className={`text-[11px] leading-relaxed pt-1.5 border-t ${isMine ? 'border-emerald-500/50 text-emerald-50 italic' : 'border-slate-200 text-emerald-800 italic'}`}>
                                {translatedTexts[msg.id]}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => handleTranslateMessage(msg)}
                              disabled={translatingId === msg.id}
                              className={`text-[10px] font-bold underline underline-offset-2 flex items-center gap-1 ${isMine ? 'text-emerald-200 hover:text-white' : 'text-emerald-700 hover:text-emerald-900'}`}
                            >
                              <Globe className="w-3 h-3" />
                              {translatingId === msg.id ? 'Translating...' : translatedTexts[msg.id] ? 'Hide translation' : `Translate to ${translateTargetLang.toUpperCase()}`}
                            </button>
                          </div>
                        )}
                        {msg.type === 'image' && (
                          <img src={msg.imageUrl} alt={msg.fileName || 'Attachment'} className="rounded-xl max-h-48 w-full object-cover border border-black/10" />
                        )}
                        {msg.type === 'voice' && (
                          <button type="button" onClick={() => togglePlayVoice(msg.id)} className="flex items-center gap-2.5 min-w-[160px]">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${isMine ? 'bg-white text-emerald-800' : 'bg-emerald-100 text-emerald-800'}`}>
                              {playingVoiceId === msg.id ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                            </div>
                            <span className={`text-[10px] font-bold ${isMine ? 'text-emerald-100' : 'text-slate-500'}`}>{msg.duration}</span>
                          </button>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-400 mt-0.5 px-1">{msg.time}</span>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
              <form onSubmit={handleSendText} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
                <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition shrink-0">
                  <ImageIcon className="w-4 h-4" />
                </button>
                {isRecording ? (
                  <div className="flex-1 bg-red-50 border border-red-200 text-red-700 rounded-full px-4 py-2 text-xs font-bold flex items-center justify-between">
                    <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" /> Recording...</span>
                    <span>0:{recordingSeconds < 10 ? '0' : ''}{recordingSeconds}</span>
                  </div>
                ) : (
                  <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type a message..." className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600" />
                )}
                {chatInput.trim() && !isRecording ? (
                  <button type="submit" className="p-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white transition shrink-0">
                    <Send className="w-4 h-4" />
                  </button>
                ) : (
                  <button type="button" onClick={toggleVoiceRecording} className={`p-2.5 rounded-full transition shrink-0 ${isRecording ? 'bg-red-600 text-white' : 'bg-emerald-700 text-white'}`}>
                    {isRecording ? <Square className="w-4 h-4 fill-white" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Worker Profile Modal */}
        {profileWorker && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl max-h-[88vh] overflow-y-auto">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0 ${profileWorker.isTeam ? 'bg-emerald-900' : 'bg-emerald-700'}`}>{profileWorker.initials}</div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{profileWorker.name}</h3>
                    <p className="text-xs text-slate-500">{profileWorker.trade} • {profileWorker.itiId}</p>
                    <div className="mt-1">{renderBadge(profileWorker.level)}</div>
                  </div>
                </div>
                <button onClick={() => setProfileWorker(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-500"><X className="w-4 h-4" /></button>
              </div>
              <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-3.5 grid grid-cols-2 gap-3 text-xs">
                <div><p className="text-[10px] font-bold text-emerald-700 uppercase">Area</p><p className="font-semibold text-slate-800 mt-0.5">{profileWorker.area}</p></div>
                <div><p className="text-[10px] font-bold text-emerald-700 uppercase">Distance</p><p className="font-semibold text-slate-800 mt-0.5">{profileWorker.distance} away</p></div>
                <div><p className="text-[10px] font-bold text-emerald-700 uppercase">Experience</p><p className="font-semibold text-slate-800 mt-0.5">{profileWorker.experience}</p></div>
                <div><p className="text-[10px] font-bold text-emerald-700 uppercase">Jobs Completed</p><p className="font-semibold text-slate-800 mt-0.5">{profileWorker.completedJobs} verified</p></div>
              </div>
              <div className="space-y-2">
                {profileWorker.reviews.map((rev, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-3 space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-slate-800">{rev.user}</span>
                      <span className="font-bold text-emerald-700">★ {rev.rating}.0</span>
                    </div>
                    <p className="text-xs text-slate-600">{rev.text}</p>
                  </div>
                ))}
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
                  Book • ₹{calculatePrice(profileWorker).total}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Pre-Booking Modal */}
        {selectedWorker && (() => {
          const pricing = calculatePrice(selectedWorker);
          return (
            <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
              <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg">Pre-Book Service</h3>
                    <p className="text-xs text-slate-500">{selectedWorker.name} • {selectedWorker.trade}</p>
                  </div>
                  <button onClick={() => setSelectedWorker(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-500"><X className="w-4 h-4" /></button>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5 text-emerald-700" /> Select Date</p>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {UPCOMING_DATES.map((d) => {
                      const active = selectedDate === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setSelectedDate(d.id);
                            setSelectedSlot(TIME_SLOTS.find((s) => !isSlotBooked(selectedWorker.id, d.id, s)) || '');
                          }}
                          className={`flex flex-col items-center justify-center min-w-[72px] py-2 px-2 rounded-xl border text-center transition shrink-0 ${active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-slate-50 text-slate-700 border-slate-200'}`}
                        >
                          <span className={`text-[10px] font-semibold ${active ? 'text-emerald-100' : 'text-slate-400'}`}>{d.dayName}</span>
                          <span className="text-xs font-extrabold mt-0.5">{d.dateLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-emerald-700" /> Available Slots</p>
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
                          className={`py-2 px-2 rounded-xl text-xs font-semibold border transition flex flex-col items-center ${booked ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through' : active ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-emerald-50/70 text-emerald-800 border-emerald-200'}`}
                        >
                          <span>{slot}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">Payment after work finished</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => setPaymentMethod('upi')} className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${paymentMethod === 'upi' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-white border-slate-200 text-slate-600'}`}>
                      <Smartphone className="w-4 h-4" /> UPI
                    </button>
                    <button type="button" onClick={() => setPaymentMethod('cash')} className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${paymentMethod === 'cash' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-white border-slate-200 text-slate-600'}`}>
                      <Banknote className="w-4 h-4" /> Cash
                    </button>
                  </div>
                </div>
                <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-slate-600">Base Service Rate</span><span className="font-semibold text-slate-800">₹{pricing.base}</span></div>
                  {pricing.levelBonus > 0 && (
                    <div className="flex justify-between"><span className="text-slate-600">Level {selectedWorker.level} Bonus (+{(selectedWorker.level - 1) * 5}%)</span><span className="font-semibold text-emerald-700">+₹{pricing.levelBonus}</span></div>
                  )}
                  <div className="flex justify-between"><span className="text-slate-600">Distance ({pricing.distanceKm} km × ₹{PER_KM_CHARGE})</span><span className="font-semibold text-slate-800">+₹{pricing.distanceCharge}</span></div>
                  <div className="border-t border-emerald-100 pt-2 flex justify-between text-sm font-extrabold text-slate-900"><span>Total Payable</span><span>₹{pricing.total}</span></div>
                  <p className="text-[10px] text-slate-500 text-right">Pay via {paymentMethod === 'cash' ? 'Cash' : 'UPI'} after work is finished</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setSelectedWorker(null)} className="flex-1 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600">Cancel</button>
                  <button disabled={!selectedSlot} onClick={() => handleConfirmBooking(selectedWorker)} className="flex-1 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white text-xs font-bold shadow-md transition">Confirm Booking</button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Dual-Way Rating Modal */}
        {ratingTarget && (
          <div className="fixed inset-0 bg-emerald-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 space-y-4 shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {ratingTarget.type === 'customerToWorker' ? 'Rate Skilled Worker' : 'Rate Household'}
                  </h3>
                  <p className="text-xs text-slate-500">How was your experience with {ratingTarget.name}?</p>
                </div>
                <button onClick={() => setRatingTarget(null)} className="p-1.5 rounded-full bg-slate-100 text-slate-500"><X className="w-4 h-4" /></button>
              </div>
              <div className="flex justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" onClick={() => setRatingStars(star)} className="p-1 transition active:scale-90">
                    <Star className={`w-8 h-8 ${star <= ratingStars ? 'text-emerald-600 fill-emerald-600' : 'text-slate-200'}`} />
                  </button>
                ))}
              </div>
              <textarea rows={3} value={ratingComment} onChange={(e) => setRatingComment(e.target.value)} placeholder="Share your feedback..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600" />
              <button onClick={handleSubmitRating} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm shadow-md transition">
                Submit {ratingStars}★ Rating
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}