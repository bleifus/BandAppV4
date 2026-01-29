
import React from 'react';

export const COLORS = {
  bg: '#0a0a0a',
  surface: '#1a1a1a',
  text: '#e0e0e0',
  textMuted: '#a0a0a0',
  accent: '#ff6b35',
  accentHover: '#ff8c42',
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
};

export const EVENT_STATUS_LABELS: Record<string, string> = {
  Requested: 'Angefragt',
  Reserved: 'Reserviert',
  Confirmed: 'Bestätigt',
  CancelledByUser: 'Storniert Veranstalter',
  CancelledByBand: 'Abgesagt Band',
};

export const EVENT_TYPE_ICONS: Record<string, string> = {
  Rehearsal: '🎸',
  Gig: '🎤',
  Recording: '🎧',
  Meeting: '📅',
};
