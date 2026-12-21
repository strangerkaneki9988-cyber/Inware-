/**
 * INWARE - Unified Native-Quality Liquid Glass SVG Icon System
 * 
 * Provides crisp 24x24 SVG icons with 1.75-2px stroke width, rounded caps/joins,
 * proper centering, currentColor support, and filled/active state variants.
 */

export const icons = {
  home: {
    outline: `<path d="M3 10.5L12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5H15a1.5 1.5 0 0 1-1.5-1.5v-4.5h-3v4.5A1.5 1.5 0 0 1 9 21H4.5A1.5 1.5 0 0 1 3 19.5v-9z"/>`,
    filled: `<path d="M3 10.5L12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5H15a1.5 1.5 0 0 1-1.5-1.5v-4.5h-3v4.5A1.5 1.5 0 0 1 9 21H4.5A1.5 1.5 0 0 1 3 19.5v-9z" fill="currentColor" stroke="currentColor"/>`
  },
  search: {
    outline: `<circle cx="11" cy="11" r="7.25"/><path d="M16.5 16.5L21 21"/>`,
    filled: `<circle cx="11" cy="11" r="7.25" stroke-width="2.5"/><path d="M16.5 16.5L21 21" stroke-width="2.5"/>`
  },
  reels: {
    outline: `<rect x="2.5" y="3.5" width="19" height="17" rx="3.5"/><path d="M2.5 8.5h19"/><path d="M7 3.5l3.5 5"/><path d="M13.5 3.5l3.5 5"/><polygon points="10 11.5 16 15 10 18.5" fill="currentColor" stroke="none"/>`,
    filled: `<rect x="2.5" y="3.5" width="19" height="17" rx="3.5" fill="currentColor" fill-opacity="0.25"/><path d="M2.5 8.5h19"/><path d="M7 3.5l3.5 5"/><path d="M13.5 3.5l3.5 5"/><polygon points="10 11.5 16 15 10 18.5" fill="currentColor" stroke="none"/>`
  },
  plus: {
    outline: `<path d="M12 5v14M5 12h14"/>`,
    filled: `<path d="M12 4v16M4 12h16" stroke-width="2.5"/>`
  },
  "plus-circle": {
    outline: `<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`,
    filled: `<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.2"/><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`
  },
  heart: {
    outline: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>`,
    filled: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor" stroke="currentColor"/>`
  },
  comment: {
    outline: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8.5v.5z"/>`,
    filled: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8.5v.5z" fill="currentColor" stroke="currentColor"/>`
  },
  share: {
    outline: `<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>`,
    filled: `<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" fill="currentColor" fill-opacity="0.25"/>`
  },
  send: {
    outline: `<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>`,
    filled: `<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" fill="currentColor" fill-opacity="0.25"/>`
  },
  bookmark: {
    outline: `<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>`,
    filled: `<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill="currentColor" stroke="currentColor"/>`
  },
  bell: {
    outline: `<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>`,
    filled: `<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" fill="currentColor" stroke="currentColor"/>`
  },
  chat: {
    outline: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8.5v.5z"/>`,
    filled: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8.5v.5z" fill="currentColor" stroke="currentColor"/>`
  },
  user: {
    outline: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    filled: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" fill="currentColor" stroke="currentColor"/><circle cx="12" cy="7" r="4" fill="currentColor" stroke="currentColor"/>`
  },
  settings: {
    outline: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
    filled: `<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>`
  },
  "arrow-left": {
    outline: `<path d="M19 12H5M12 19l-7-7 7-7"/>`,
    filled: `<path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2.5"/>`
  },
  back: {
    outline: `<path d="M19 12H5M12 19l-7-7 7-7"/>`,
    filled: `<path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2.5"/>`
  },
  close: {
    outline: `<path d="M18 6L6 18M6 6l12 12"/>`,
    filled: `<path d="M18 6L6 18M6 6l12 12" stroke-width="2.5"/>`
  },
  x: {
    outline: `<path d="M18 6L6 18M6 6l12 12"/>`,
    filled: `<path d="M18 6L6 18M6 6l12 12" stroke-width="2.5"/>`
  },
  camera: {
    outline: `<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>`,
    filled: `<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" fill="currentColor" fill-opacity="0.25"/><circle cx="12" cy="13" r="4" fill="currentColor"/>`
  },
  image: {
    outline: `<rect x="3" y="3" width="18" height="18" rx="3" ry="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>`,
    filled: `<rect x="3" y="3" width="18" height="18" rx="3" ry="3" fill="currentColor" fill-opacity="0.25"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><polyline points="21 15 16 10 5 21"/>`
  },
  video: {
    outline: `<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="3" ry="3"/>`,
    filled: `<polygon points="23 7 16 12 23 17 23 7" fill="currentColor"/><rect x="1" y="5" width="15" height="14" rx="3" ry="3" fill="currentColor"/>`
  },
  music: {
    outline: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
    filled: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/>`
  },
  edit: {
    outline: `<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>`,
    filled: `<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" fill="currentColor" fill-opacity="0.25"/>`
  },
  trash: {
    outline: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>`,
    filled: `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="currentColor" fill-opacity="0.2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>`
  },
  flag: {
    outline: `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>`,
    filled: `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" fill="currentColor"/><path d="M4 22v-7"/>`
  },
  link: {
    outline: `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,
    filled: `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`
  },
  block: {
    outline: `<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>`
  },
  "volume-x": {
    outline: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`,
    filled: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`
  },
  mute: {
    outline: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`,
    filled: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`
  },
  "volume-2": {
    outline: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`,
    filled: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`
  },
  unmute: {
    outline: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`,
    filled: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>`
  },
  verified: {
    outline: `<path d="M12 2l2.4 2.4 3.4-.4 1.1 3.2 2.8 1.9-1 3.2 1 3.2-2.8 1.9-1.1 3.2-3.4-.4L12 22l-2.4-1.6-3.4.4-1.1-3.2-2.8-1.9 1-3.2-1-3.2 2.8-1.9 1.1-3.2 3.4.4z"/><polyline points="9 12 11 14 15 10"/>`,
    filled: `<path d="M12 2l2.4 2.4 3.4-.4 1.1 3.2 2.8 1.9-1 3.2 1 3.2-2.8 1.9-1.1 3.2-3.4-.4L12 22l-2.4-1.6-3.4.4-1.1-3.2-2.8-1.9 1-3.2-1-3.2 2.8-1.9 1.1-3.2 3.4.4z" fill="#a855f7" stroke="#a855f7"/><polyline points="9 12 11 14 15 10" stroke="#ffffff" stroke-width="2" fill="none"/>`
  },
  "more-horizontal": {
    outline: `<circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/><circle cx="5" cy="12" r="1.5" fill="currentColor"/>`,
    filled: `<circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/><circle cx="5" cy="12" r="2" fill="currentColor"/>`
  },
  "more-vertical": {
    outline: `<circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="5" r="1.5" fill="currentColor"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/>`,
    filled: `<circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="5" r="2" fill="currentColor"/><circle cx="12" cy="19" r="2" fill="currentColor"/>`
  },
  check: {
    outline: `<polyline points="20 6 9 17 4 12"/>`,
    filled: `<polyline points="20 6 9 17 4 12" stroke-width="2.5"/>`
  },
  "chevron-right": {
    outline: `<polyline points="9 18 15 12 9 6"/>`,
    filled: `<polyline points="9 18 15 12 9 6" stroke-width="2.5"/>`
  },
  "chevron-left": {
    outline: `<polyline points="15 18 9 12 15 6"/>`,
    filled: `<polyline points="15 18 9 12 15 6" stroke-width="2.5"/>`
  },
  "chevron-down": {
    outline: `<polyline points="6 9 12 15 18 9"/>`,
    filled: `<polyline points="6 9 12 15 18 9" stroke-width="2.5"/>`
  },
  "arrow-right": {
    outline: `<path d="M5 12h14M12 5l7 7-7 7"/>`,
    filled: `<path d="M5 12h14M12 5l7 7-7 7" stroke-width="2.5"/>`
  },
  play: {
    outline: `<polygon points="5 3 19 12 5 21 5 3"/>`,
    filled: `<polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="currentColor"/>`
  },
  pause: {
    outline: `<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>`,
    filled: `<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>`
  },
  eye: {
    outline: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`,
    filled: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>`
  },
  mic: {
    outline: `<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>`,
    filled: `<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" fill="currentColor"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>`
  },
  phone: {
    outline: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`,
    filled: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor" stroke="currentColor"/>`
  },
  users: {
    outline: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    filled: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor"/><circle cx="9" cy="7" r="4" fill="currentColor"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`
  },
  "user-plus": {
    outline: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>`,
    filled: `<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor"/><circle cx="9" cy="7" r="4" fill="currentColor"/><line x1="20" y1="8" x2="20" y2="14" stroke-width="2.5"/><line x1="23" y1="11" x2="17" y2="11" stroke-width="2.5"/>`
  },
  logout: {
    outline: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>`,
    filled: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7" stroke-width="2.5"/><line x1="21" y1="12" x2="9" y2="12" stroke-width="2.5"/>`
  },
  crown: {
    outline: `<path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14v2H5z"/>`,
    filled: `<path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14v2H5z" fill="currentColor"/>`
  },
  grid: {
    outline: `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>`,
    filled: `<rect x="3" y="3" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="currentColor"/>`
  },
  refresh: {
    outline: `<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>`,
    filled: `<polyline points="23 4 23 10 17 10" stroke-width="2.5"/><polyline points="1 20 1 14 7 14" stroke-width="2.5"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>`
  },
  shield: {
    outline: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,
    filled: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.25"/>`
  },
  lock: {
    outline: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
    filled: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="currentColor"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`
  },
  palette: {
    outline: `<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>`,
    filled: `<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" fill="currentColor" fill-opacity="0.25"/>`
  },
  tag: {
    outline: `<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>`,
    filled: `<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="currentColor" fill-opacity="0.25"/><line x1="7" y1="7" x2="7.01" y2="7"/>`
  },
  sparkles: {
    outline: `<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zM19 16l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z"/>`,
    filled: `<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zM19 16l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z" fill="currentColor" stroke="none"/>`
  },
  menu: {
    outline: `<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>`,
    filled: `<line x1="3" y1="12" x2="21" y2="12" stroke-width="2.5"/><line x1="3" y1="6" x2="21" y2="6" stroke-width="2.5"/><line x1="3" y1="18" x2="21" y2="18" stroke-width="2.5"/>`
  },
  clock: {
    outline: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><polyline points="12 6 12 12 16 14"/>`
  },
  "help-circle": {
    outline: `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>`
  },
  info: {
    outline: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`
  },
  globe: {
    outline: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`
  },
  "eye-off": {
    outline: `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`,
    filled: `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`
  },
  download: {
    outline: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`,
    filled: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10" stroke-width="2.5"/><line x1="12" y1="15" x2="12" y2="3" stroke-width="2.5"/>`
  },
  repeat: {
    outline: `<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>`,
    filled: `<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>`
  },
  star: {
    outline: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
    filled: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>`
  },
  key: {
    outline: `<path d="M21 2l-2 2m-1.5 1.5L14 9l-2-2-4 4 2 2-3 3-2-2-3 3 1 1-2 2"/><circle cx="7.5" cy="16.5" r="4.5"/>`,
    filled: `<path d="M21 2l-2 2m-1.5 1.5L14 9l-2-2-4 4 2 2-3 3-2-2-3 3 1 1-2 2"/><circle cx="7.5" cy="16.5" r="4.5" fill="currentColor" fill-opacity="0.25"/>`
  },
  archive: {
    outline: `<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>`,
    filled: `<polyline points="21 8 21 21 3 21 3 8" fill="currentColor" fill-opacity="0.2"/><rect x="1" y="3" width="22" height="5" fill="currentColor"/><line x1="10" y1="12" x2="14" y2="12"/>`
  },
  slash: {
    outline: `<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>`,
    filled: `<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.2"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>`
  }
};

/**
 * Returns raw SVG string for an icon.
 * @param {string} name - The name of the icon
 * @param {Object} [options]
 * @param {number} [options.size=24] - Dimensions in px
 * @param {boolean} [options.active=false] - Whether to use the filled active state
 * @param {boolean} [options.filled=false] - Explicit fill flag (alias for active)
 * @param {string} [options.className=''] - Additional CSS classes
 * @param {number} [options.strokeWidth=1.85] - SVG stroke width
 * @param {string} [options.color='currentColor'] - SVG stroke/fill color
 * @returns {string} Clean SVG markup string
 */
export function getIconSvg(name, options = {}) {
  const iconDef = icons[name] || icons.home;
  const isFilled = Boolean(options.active || options.filled);
  const size = options.size || 24;
  const className = options.className ? ` ${options.className}` : "";
  const strokeWidth = options.strokeWidth || 1.85;
  const color = options.color || "currentColor";
  
  const innerPaths = (isFilled && iconDef.filled) ? iconDef.filled : iconDef.outline;
  const stateClass = isFilled ? " is-active" : " is-inactive";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-${name}${stateClass}${className}" aria-hidden="true" focusable="false">${innerPaths}</svg>`;
}

/**
 * Renders an icon directly into a DOM element or returns an SVG DOM element.
 * @param {string} name - Icon name
 * @param {Object} [options]
 * @returns {HTMLElement} SVG element
 */
export function renderIcon(name, options = {}) {
  const wrapper = document.createElement("span");
  wrapper.className = "iw-icon-host";
  wrapper.innerHTML = getIconSvg(name, options);
  return wrapper.firstElementChild;
}

// React component helper for JSX compatibility if required
export function Icon({ name, size = 24, active = false, filled = false, className = "", color = "currentColor", ...props }) {
  const svgHtml = getIconSvg(name, { size, active, filled, className, color });
  return null; // For standard React usage or fallback
}

// Attach globally for vanilla pages
if (typeof window !== "undefined") {
  window.InwareIcons = {
    icons,
    getIconSvg,
    renderIcon
  };
}
