
export type MemberRole = 'Admin' | 'Member';

export type AttendanceStatus = 'Confirmed' | 'Declined' | 'Pending';

export type EventStatus = 'Requested' | 'Reserved' | 'Confirmed' | 'CancelledByUser' | 'CancelledByBand';

export type EventType = 'Rehearsal' | 'Gig' | 'Recording' | 'Meeting';

export interface Member {
  id: string;
  name: string;
  email?: string;
  role: MemberRole;
  instrument?: string;
  avatar: string;
}

export interface Invitation {
  id: string;
  email: string;
  role: MemberRole;
  sentAt: string;
}

export interface BandEvent {
  id: string;
  bandId: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  type: EventType;
  status: EventStatus;
  location: string;
  parking?: string;
  catering?: string;
  accommodation?: boolean;
  travelTimeFromHamburgCenter?: string;
  fee?: number;
  costs?: number;
  equipmentToBring?: string[];
  notes?: string;
  attendance: Record<string, AttendanceStatus>;
}

export interface Task {
  id: string;
  bandId: string;
  title: string;
  assignedTo: string;
  deadline?: string;
  completed: boolean;
}

export interface Song {
  id: string;
  bandId: string;
  title: string;
  artist?: string;
  duration?: string;
  key?: string;
  bpm?: number;
  status: 'Live-Ready' | 'NeedsPractice' | 'InWork' | 'Paused';
  tags: string[];
  lyrics?: string;
}

export interface Band {
  id: string;
  name: string;
  members: Member[];
  invitations: Invitation[];
}
