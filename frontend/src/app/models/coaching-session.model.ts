export interface CoachingSessionEvent {
  eventId: number;
  tripId: number;
  type: number;
  severity: number;
  speedKmh: number;
  occurredAt: string;
  reviewStatus: number;
}

export interface CoachingSession {
  id: number;
  driverId: number;
  driverName: string;
  managerId: number;
  managerName: string;
  scheduledAt: string;
  topic: string;
  status: number;
  notes: string;
  linkedEvents: CoachingSessionEvent[];
}
