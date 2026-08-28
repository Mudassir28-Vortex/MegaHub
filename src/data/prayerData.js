// Prayer Times & Qibla Direction Engine for NOOR AI
export const PRAYER_CITIES = [
  { id: "karachi", name: "Karachi, Pakistan", country: "Pakistan", lat: 24.8607, lng: 67.0011, qibla: 268, timezone: "Asia/Karachi" },
  { id: "makkah", name: "Makkah, Saudi Arabia", country: "Saudi Arabia", lat: 21.3891, lng: 39.8579, qibla: 0, timezone: "Asia/Riyadh" },
  { id: "madinah", name: "Madinah, Saudi Arabia", country: "Saudi Arabia", lat: 24.5247, lng: 39.5692, qibla: 174, timezone: "Asia/Riyadh" },
  { id: "dubai", name: "Dubai, United Arab Emirates", country: "UAE", lat: 25.2048, lng: 55.2708, qibla: 260, timezone: "Asia/Dubai" },
  { id: "istanbul", name: "Istanbul, Turkey", country: "Turkey", lat: 41.0082, lng: 28.9784, qibla: 151, timezone: "Europe/Istanbul" },
  { id: "cairo", name: "Cairo, Egypt", country: "Egypt", lat: 30.0444, lng: 31.2357, qibla: 136, timezone: "Africa/Cairo" },
  { id: "london", name: "London, United Kingdom", country: "UK", lat: 51.5074, lng: -0.1278, qibla: 119, timezone: "Europe/London" },
  { id: "newyork", name: "New York, USA", country: "USA", lat: 40.7128, lng: -74.0060, qibla: 58, timezone: "America/New_York" },
  { id: "jakarta", name: "Jakarta, Indonesia", country: "Indonesia", lat: -6.2088, lng: 106.8456, qibla: 295, timezone: "Asia/Jakarta" },
  { id: "kualalumpur", name: "Kuala Lumpur, Malaysia", country: "Malaysia", lat: 3.1390, lng: 101.6869, qibla: 293, timezone: "Asia/Kuala_Lumpur" },
];

export const DEFAULT_PRAYER_SCHEDULE = {
  city: "Karachi, Pakistan",
  hijriDate: "14 Safar 1448 AH",
  gregorianDate: "Friday, 28 August 2026",
  nextPrayer: "Asr",
  nextPrayerTime: "04:37 PM",
  remainingFormatted: "01:15:32",
  fajr: "04:52 AM",
  sunrise: "06:10 AM",
  dhuhr: "12:35 PM",
  asr: "04:37 PM",
  maghrib: "06:58 PM",
  isha: "08:18 PM",
  prayers: [
    { name: "Fajr", arabic: "الفجر", time: "04:52 AM", passed: true, icon: "Sunrise" },
    { name: "Sunrise", arabic: "الشروق", time: "06:10 AM", passed: true, icon: "SunMedium" },
    { name: "Dhuhr", arabic: "الظهر", time: "12:35 PM", passed: true, icon: "Sun" },
    { name: "Asr", arabic: "العصر", time: "04:37 PM", passed: false, isNext: true, icon: "SunDim" },
    { name: "Maghrib", arabic: "المغرب", time: "06:58 PM", passed: false, icon: "Sunset" },
    { name: "Isha", arabic: "العشاء", time: "08:18 PM", passed: false, icon: "Moon" }
  ]
};
