/*
  Mock data for the Bookings screens (taken from the Figma design).
  The design is set in October 2026, so "today" is fixed to Mon, Oct 5 2026.
*/

export const TODAY = new Date(2026, 9, 5)

export const CREATOR = {
  name: 'Karina Dang',
  initials: 'KD',
  email: 'karinadang.design@gmail.com',
  website: 'creators.app/aanya',
  websiteInitials: 'AK',
  bookingLink: 'creator.link/aisha',
}

export const STATS = [
  { label: 'Total live streams', value: '1,000', change: '+12' },
  { label: 'Total video calls', value: '1,000', change: '+12' },
  { label: 'Total audio calls', value: '1,000', change: '+12' },
  { label: 'Total bookings', value: '1,000', change: '+12' },
]

// Fan requests waiting for a reply.
export const REQUESTS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    firstName: 'Priya',
    handle: '@priya.wellness',
    note: 'First-time booking',
    fanSince: 'Aug 2026',
    type: 'Video',
    duration: 30,
    price: 1500,
    respondIn: '22h',
    day: 'Thu',
    date: 8,
    time: '4:00 – 4:30 PM',
    shortTime: '4:00 PM',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    message: 'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    firstName: 'Rohan',
    handle: '@rohan.lifts',
    note: 'Booked 2 calls before',
    fanSince: 'May 2026',
    type: 'Voice',
    duration: 15,
    price: 800,
    respondIn: '40h',
    day: 'Fri',
    date: 9,
    time: '11:00 – 11:15 AM',
    shortTime: '11:00 AM',
    message: 'Quick fitness Q&A, following up on your last reel.',
  },
]

// Confirmed calls.
export const UPCOMING = [
  { id: 'kabir', name: 'Kabir Singh', firstName: 'Kabir', handle: '@kabir.codes', day: 'Mon', date: 5, time: '4:00 – 4:30 PM', shortTime: '4:00 PM', type: 'Video', duration: 30, price: 1500 },
  { id: 'ananya', name: 'Ananya Rao', firstName: 'Ananya', handle: '@ananya.reads', day: 'Wed', date: 7, time: '6:00 – 6:15 PM', shortTime: '6:00 PM', type: 'Voice', duration: 15, price: 800 },
  { id: 'meera', name: 'Meera Iyer', firstName: 'Meera', handle: '@meera.makes', day: 'Sat', date: 10, time: '12:00 – 12:30 PM', shortTime: '12:00 PM', type: 'Video', duration: 30, price: 1500 },
]

// Calls later in October, used to warn when blocking days off.
export const BOOKED_LATER = [
  { name: 'Ananya Rao', date: new Date(2026, 9, 21), label: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { name: 'Mamaearth', date: new Date(2026, 9, 22), label: 'Thu, Oct 22 · 2:00 PM · Video' },
]

// Times are minutes after midnight (600 = 10:00 AM).
export const WEEKLY_HOURS = [
  { day: 'Monday', on: true, blocks: [{ start: 600, end: 780 }, { start: 900, end: 1080 }] },
  { day: 'Tuesday', on: true, blocks: [{ start: 600, end: 780 }, { start: 840, end: 1080 }] },
  { day: 'Wednesday', on: true, blocks: [{ start: 600, end: 1080 }] },
  { day: 'Thursday', on: true, blocks: [{ start: 660, end: 780 }, { start: 840, end: 1080 }] },
  { day: 'Friday', on: true, blocks: [{ start: 600, end: 960 }] },
  { day: 'Saturday', on: true, blocks: [{ start: 660, end: 840 }] },
  { day: 'Sunday', on: false, blocks: [] },
]

// Times offered in the hours picker: every half hour from 6:00 AM to 11:30 PM.
export const TIME_OPTIONS = Array.from({ length: 36 }, (_, i) => 360 + i * 30)

export const UNAVAILABLE_DAYS = [
  { id: 'travel', from: new Date(2026, 9, 15), to: new Date(2026, 9, 18), note: 'Travelling' },
]

export const BOOKING_RULES = [
  { id: 'break', label: 'Break between calls', options: ['No break', '5 min', '10 min', '15 min', '30 min'], recommended: '15 min' },
  { id: 'notice', label: 'Notice before a booking', options: ['2 hours', '12 hours', '24 hours', '48 hours'], recommended: '24 hours' },
  { id: 'window', label: 'Book up to', options: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead'], recommended: '30 days ahead' },
]

export const PRICES = [
  { id: 'video', label: 'Video call', duration: '30 min', price: 1500 },
  { id: 'voice', label: 'Voice call', duration: '15 min', price: 800 },
]

/* ---------- small helpers ---------- */

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

export function formatTime(minutes, withPeriod = true) {
  const h = Math.floor(minutes / 60) % 24
  const m = minutes % 60
  const hour12 = h % 12 === 0 ? 12 : h % 12
  const period = h < 12 ? 'AM' : 'PM'
  return `${hour12}:${String(m).padStart(2, '0')}${withPeriod ? ` ${period}` : ''}`
}

// "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both are in the same half of the day.
export function formatRange({ start, end }) {
  const samePeriod = start < 720 === end < 720
  return samePeriod
    ? `${formatTime(start, false)} – ${formatTime(end)}`
    : `${formatTime(start)} – ${formatTime(end)}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const shortDate = (d) => `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`
export const monthShort = (d) => MONTHS[d.getMonth()]
