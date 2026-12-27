// Same shape as LiveEventDto in the backend (Type and Severity arrive as text)
export interface LiveEvent {
  eventId: number;
  tripId: number;
  driverName: string;
  type: string;
  severity: string;
  isHighSeverity: boolean;
  speedKmh: number;
  latitude: number;
  longitude: number;
  occurredAt: string;
}
