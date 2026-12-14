export type ReservationPreferences = {
  date: string;
  time: string;
  guests: number;
};

export type ReservationField =
  keyof ReservationPreferences;

export type ReservationErrors = Partial<
  Record<ReservationField, string>
>;

export type ReservationValidationResult =
  | {
      success: true;
      data: ReservationPreferences;
    }
  | {
      success: false;
      errors: ReservationErrors;
    };