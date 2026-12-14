import { brand } from "@/data/brand";

export const reservationConfig = {
  timezone: brand.location.timezone,
  minimumGuests: 1,
  maximumGuests: 12,
  defaultGuests: 2,
  maximumAdvanceDays: 90,
  firstTime: "11:00",
  lastTime: "22:30",
  intervalMinutes: 30,
  demoMode: true,
  liveAvailability: false,
  liveReservations: false,
} as const;