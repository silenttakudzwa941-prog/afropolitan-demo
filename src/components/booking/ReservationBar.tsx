"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
} from "lucide-react";

import { Container, EditorialLabel } from "@/components/ui";
import { brand } from "@/data/brand";
import { reservationConfig } from "@/data/reservation";

import {
  addCalendarDays,
  formatReservationDate,
  formatReservationTime,
  getReservationTimeOptions,
  getRestaurantDateTime,
  validateReservationPreferences,
} from "@/lib/reservation";

import type {
  ReservationErrors,
  ReservationPreferences,
} from "@/types/reservation";

const timeOptions = getReservationTimeOptions();

export function ReservationBar() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(
    String(reservationConfig.defaultGuests),
  );

  const [today, setToday] = useState("");
  const [maximumDate, setMaximumDate] = useState("");

  const [errors, setErrors] = useState<ReservationErrors>({});

  const [preview, setPreview] =
    useState<ReservationPreferences | null>(null);

  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSelectElement>(null);
  const guestsRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    function refreshDateLimits() {
      const current = getRestaurantDateTime();

      setToday(current.date);

      setMaximumDate(
        addCalendarDays(
          current.date,
          reservationConfig.maximumAdvanceDays,
        ),
      );
    }

    refreshDateLimits();

    const interval = window.setInterval(
      refreshDateLimits,
      30_000,
    );

    return () => window.clearInterval(interval);
  }, []);

  function clearFeedback() {
    setErrors({});
    setPreview(null);
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setPreview(null);

    const result = validateReservationPreferences({
      date,
      time,
      guests: Number(guests),
    });

    if (!result.success) {
      setErrors(result.errors);

      if (result.errors.date) {
        dateRef.current?.focus();
      } else if (result.errors.time) {
        timeRef.current?.focus();
      } else if (result.errors.guests) {
        guestsRef.current?.focus();
      }

      return;
    }

    setErrors({});
    setPreview(result.data);
  }

  return (
    <section
      id="reservations"
      aria-labelledby="reservation-heading"
      className="section-teal relative isolate overflow-hidden"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 100% 0%, rgba(105,193,195,0.14), transparent 60%)",
        }}
      />

      <Container className="py-14 sm:py-20">

        <div className="grid items-end gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

          <div>

            <EditorialLabel className="text-champagne">
              Your table is waiting
            </EditorialLabel>

            <h2
              id="reservation-heading"
              className="display-title mt-6 text-ivory"
            >
              Make time for
              <span className="editorial-italic block">
                something special.
              </span>
            </h2>

          </div>

          <p className="max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg">

            From intimate dinners to unforgettable
            celebrations, your next great moment
            starts here.

          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 border border-white/20 bg-midnight/15 p-5 sm:p-7"
        >

          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1fr]">

            {/* Reservation date */}

            <div className="min-w-0">

              <label
                htmlFor="reservation-date"
                className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ivory"
              >
                <CalendarDays
                  size={17}
                  className="text-champagne"
                  aria-hidden="true"
                />
                Reservation date
              </label>

              <input
                ref={dateRef}
                id="reservation-date"
                type="date"
                required
                min={today || undefined}
                max={maximumDate || undefined}
                value={date}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={
                  errors.date
                    ? "reservation-date-error"
                    : undefined
                }
                onChange={(event) => {
                  setDate(event.target.value);
                  clearFeedback();
                }}
                className="field-premium min-h-14 w-full min-w-0 border-white/30 bg-midnight/20 text-ivory"
              />

              {errors.date && (
                <p
                  id="reservation-date-error"
                  className="mt-2 text-xs leading-relaxed text-[#FFE0D8]"
                >
                  {errors.date}
                </p>
              )}

            </div>

            {/* Preferred time */}

            <div className="min-w-0">

              <label
                htmlFor="reservation-time"
                className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ivory"
              >
                <Clock3
                  size={17}
                  className="text-champagne"
                  aria-hidden="true"
                />
                Preferred time
              </label>

              <select
                ref={timeRef}
                id="reservation-time"
                required
                value={time}
                aria-invalid={Boolean(errors.time)}
                aria-describedby={
                  errors.time
                    ? "reservation-time-error"
                    : undefined
                }
                onChange={(event) => {
                  setTime(event.target.value);
                  clearFeedback();
                }}
                className="field-premium min-h-14 w-full border-white/30 bg-midnight/20 text-ivory"
              >

                <option value="" className="bg-midnight">
                  Select time
                </option>

                {timeOptions.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-midnight"
                  >
                    {formatReservationTime(option)}
                  </option>
                ))}

              </select>

              {errors.time && (
                <p
                  id="reservation-time-error"
                  className="mt-2 text-xs leading-relaxed text-[#FFE0D8]"
                >
                  {errors.time}
                </p>
              )}

            </div>

            {/* Guest count */}

            <div className="min-w-0">

              <label
                htmlFor="reservation-guests"
                className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ivory"
              >
                <Users
                  size={17}
                  className="text-champagne"
                  aria-hidden="true"
                />
                Your party
              </label>

              <select
                ref={guestsRef}
                id="reservation-guests"
                required
                value={guests}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={
                  errors.guests
                    ? "reservation-guests-error"
                    : undefined
                }
                onChange={(event) => {
                  setGuests(event.target.value);
                  clearFeedback();
                }}
                className="field-premium min-h-14 w-full border-white/30 bg-midnight/20 text-ivory"
              >

                {Array.from(
                  {
                    length:
                      reservationConfig.maximumGuests -
                      reservationConfig.minimumGuests +
                      1,
                  },
                  (_, index) => {
                    const count =
                      index + reservationConfig.minimumGuests;

                    return (
                      <option
                        key={count}
                        value={count}
                        className="bg-midnight"
                      >
                        {count} {count === 1 ? "guest" : "guests"}
                      </option>
                    );
                  },
                )}

              </select>

              {errors.guests && (
                <p
                  id="reservation-guests-error"
                  className="mt-2 text-xs leading-relaxed text-[#FFE0D8]"
                >
                  {errors.guests}
                </p>
              )}

            </div>

            {/* Reservation action */}

            <div>

              <div
                aria-hidden="true"
                className="hidden h-[29px] sm:block"
              />

              <button
                type="submit"
                className="btn-premium btn-ivory min-h-14 w-full"
              >
                Find a Table

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>

            </div>

          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-xs leading-relaxed text-ivory/80">
              For parties larger than{" "}
              {reservationConfig.maximumGuests},
              please arrange a group reservation
              directly with the restaurant.
            </p>

            <p className="shrink-0 text-xs text-ivory/75">
              All times are local to Harare.
            </p>

          </div>

          <p className="mt-4 text-xs leading-relaxed text-ivory/80">
            Preview only. Availability is not checked
            and reservations are not submitted.
          </p>

        </form>

        {/* Accessible validation and preview feedback */}

        <div aria-live="polite" aria-atomic="true">

          {Object.keys(errors).length > 0 && (
            <p className="mt-4 text-sm text-[#FFE0D8]">
              Please review the highlighted reservation fields.
            </p>
          )}

          {preview && (
            <div className="mt-6 border border-champagne/40 bg-midnight/25 p-6 sm:p-8">

              <p className="eyebrow text-champagne">
                Your reservation preferences
              </p>

              <h3 className="mt-3 font-serif text-3xl text-ivory">
                A moment worth making.
              </h3>

              <dl className="mt-6 grid gap-5 sm:grid-cols-3">

                <div>
                  <dt className="text-xs uppercase tracking-wider text-champagne">
                    Date
                  </dt>
                  <dd className="mt-2 text-sm text-ivory">
                    {formatReservationDate(preview.date)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-champagne">
                    Time
                  </dt>
                  <dd className="mt-2 text-sm text-ivory">
                    {formatReservationTime(preview.time)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-champagne">
                    Guests
                  </dt>
                  <dd className="mt-2 text-sm text-ivory">
                    {preview.guests}{" "}
                    {preview.guests === 1 ? "guest" : "guests"}
                  </dd>
                </div>

              </dl>

              <p className="mt-6 border-t border-white/15 pt-5 text-sm leading-relaxed text-ivory/85">
                Your preferences have been validated.
                This is a demonstration only.
                No table has been reserved, no availability
                has been confirmed and no payment is required.
              </p>

            </div>
          )}

        </div>

        <div className="mt-7 flex items-center gap-2 text-xs text-ivory/80">

          <MapPin
            size={16}
            strokeWidth={1.5}
            className="shrink-0 text-champagne"
            aria-hidden="true"
          />

          <span>
            {brand.location.venue} · {brand.location.city}
          </span>

        </div>

      </Container>

    </section>
  );
}