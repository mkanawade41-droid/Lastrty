"use client"

// Premium SVG-based icon components for top-notch UI quality
export const IconLightning = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
)

export const IconShield = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
  </svg>
)

export const IconCheck = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
)

export const IconGlobe = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
)

export const IconCog = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="3"></circle>
    <path
      d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m6.08 0l4.24-4.24M1 12h6m6 0h6m-1.78 7.78l-4.24-4.24m-6.08 0l-4.24 4.24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
  </svg>
)

export const IconBarChart = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <rect x="3" y="13" width="2" height="8"></rect>
    <rect x="7" y="9" width="2" height="12"></rect>
    <rect x="11" y="5" width="2" height="16"></rect>
    <rect x="15" y="11" width="2" height="10"></rect>
    <rect x="19" y="7" width="2" height="14"></rect>
  </svg>
)

export const IconLock = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
)

export const IconRefresh = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36M20.49 15a9 9 0 0 1-14.85 3.36"></path>
  </svg>
)

export const IconStar = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
  </svg>
)

export const IconRocket = ({ className = "" }) => (
  <svg className={`inline-block ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 2L11 13m0 0l-7-7m7 7l7-7m-7 7l-5 11m5-11l5 11M4 20h4"></path>
  </svg>
)
