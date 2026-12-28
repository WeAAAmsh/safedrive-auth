export interface DriverScorecardRow {
  driverId: number;
  driverName: string;
  trips: number;
  distanceKm: number;
  score: number | null;
  riskLevel: string;
  speeding: number;
  harshBraking: number;
  harshAcceleration: number;
  sharpTurn: number;
  phoneUse: number;
  coachingSessions: number;
}
