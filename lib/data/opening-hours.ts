export interface DaySchedule {
  day: string;
  dayAr: string;
  isOpen: boolean;
  hours?: string;
}

export const weeklySchedule: DaySchedule[] = [
  { day: "Lundi", dayAr: "الاثنين", isOpen: true, hours: "14:00 - 21:00" },
  { day: "Mardi", dayAr: "الثلاثاء", isOpen: true, hours: "14:00 - 21:00" },
  { day: "Mercredi", dayAr: "الأربعاء", isOpen: true, hours: "14:00 - 21:00" },
  { day: "Jeudi", dayAr: "الخميس", isOpen: true, hours: "14:00 - 21:00" },
  { day: "Vendredi", dayAr: "الجمعة", isOpen: true, hours: "14:00 - 21:00" },
  { day: "Samedi", dayAr: "السبت", isOpen: true, hours: "10:00 - 18:00" },
  { day: "Dimanche", dayAr: "الأحد", isOpen: false },
];

export function isClubOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;

  const daySchedules: Record<number, { open: number; close: number } | null> = {
    1: { open: 14 * 60, close: 21 * 60 }, // Monday
    2: { open: 14 * 60, close: 21 * 60 }, // Tuesday
    3: { open: 14 * 60, close: 21 * 60 }, // Wednesday
    4: { open: 14 * 60, close: 21 * 60 }, // Thursday
    5: { open: 14 * 60, close: 21 * 60 }, // Friday
    6: { open: 10 * 60, close: 18 * 60 }, // Saturday
    0: null, // Sunday - closed
  };

  const schedule = daySchedules[day];
  if (!schedule) return false;

  return currentTime >= schedule.open && currentTime < schedule.close;
}