export interface DaySchedule {
  day: string;
  dayAr: string;
  isOpen: boolean;
  morningHours?: string;
  eveningHours?: string;
}

export const weeklySchedule: DaySchedule[] = [
  { day: "Lundi", dayAr: "الاثنين", isOpen: false },
  { day: "Mardi", dayAr: "الثلاثاء", isOpen: true, morningHours: "08:00 - 12:00", eveningHours: "14:00 - 18:00" },
  { day: "Mercredi", dayAr: "الأربعاء", isOpen: true, morningHours: "08:00 - 12:00", eveningHours: "14:00 - 18:00" },
  { day: "Jeudi", dayAr: "الخميس", isOpen: true, morningHours: "08:00 - 12:00", eveningHours: "14:00 - 18:00" },
  { day: "Vendredi", dayAr: "الجمعة", isOpen: true, morningHours: "08:00 - 12:00", eveningHours: "14:00 - 18:00" },
  { day: "Samedi", dayAr: "السبت", isOpen: true, morningHours: "08:00 - 12:00", eveningHours: "14:00 - 18:00" },
  { day: "Dimanche", dayAr: "الأحد", isOpen: true, morningHours: "08:00 - 13:00" },
];

export function isClubOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;

  // Day schedules: 0 = Sunday, 1 = Monday, etc.
  const daySchedules: Record<number, { morning: { open: number; close: number }; evening?: { open: number; close: number } } | null> = {
    0: { morning: { open: 8 * 60, close: 13 * 60 } }, // Sunday: 8-13
    1: null, // Monday: closed
    2: { morning: { open: 8 * 60, close: 12 * 60 }, evening: { open: 14 * 60, close: 18 * 60 } }, // Tuesday
    3: { morning: { open: 8 * 60, close: 12 * 60 }, evening: { open: 14 * 60, close: 18 * 60 } }, // Wednesday
    4: { morning: { open: 8 * 60, close: 12 * 60 }, evening: { open: 14 * 60, close: 18 * 60 } }, // Thursday
    5: { morning: { open: 8 * 60, close: 12 * 60 }, evening: { open: 14 * 60, close: 18 * 60 } }, // Friday
    6: { morning: { open: 8 * 60, close: 12 * 60 }, evening: { open: 14 * 60, close: 18 * 60 } }, // Saturday
  };

  const schedule = daySchedules[day];
  if (!schedule) return false;

  const inMorning = currentTime >= schedule.morning.open && currentTime < schedule.morning.close;
  const inEvening = schedule.evening && currentTime >= schedule.evening.open && currentTime < schedule.evening.close;

  return inMorning || inEvening || false;
}

export function getCurrentDayName(): string {
  const days = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return days[new Date().getDay()];
}

export function getCurrentTimeString(): string {
  const now = new Date();
  return now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}