import { useState } from 'react'

export type OrgLogoKey = 'colan' | 'aspirasys' | 'srmist' | 'islamiah'

interface OrganizationLogoProps {
  org: OrgLogoKey
  name: string
  size?: number
}

const LOCAL_LOGO_PATHS: Record<OrgLogoKey, string> = {
  colan: '/images/logos/colan-infotech.png',
  aspirasys: '/images/logos/aspirasys.png',
  srmist: '/images/logos/srmist.png',
  islamiah: '/images/logos/islamiah-college.png',
}

function FallbackEmblem({ org }: { org: OrgLogoKey }) {
  if (org === 'colan') {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="colan-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#colan-g)" />
        <path
          d="M28.5 16.5C26.7 14.9 24.4 14 22 14C16.5 14 12 18.5 12 24C12 29.5 16.5 34 22 34C24.5 34 26.8 33.1 28.6 31.4"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="33" cy="24" r="3" fill="#22D3EE" />
        <path d="M33 15V19M33 29V33" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (org === 'aspirasys') {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="asp-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#asp-g)" />
        <path d="M24 11L35 34H29.5L24 22.5L18.5 34H13L24 11Z" fill="white" />
        <path d="M18 28.5H30" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (org === 'srmist') {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="srm-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#srm-g)" />
        <path
          d="M24 9L37 14.5V23.5C37 31 31.4 36.8 24 39C16.6 36.8 11 31 11 23.5V14.5L24 9Z"
          fill="#0F172A"
          fillOpacity="0.45"
          stroke="#FBBF24"
          strokeWidth="2"
        />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="sans-serif"
          fontSize="11"
          fontWeight="bold"
        >
          SRM
        </text>
      </svg>
    )
  }

  // islamiah
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="isl-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#isl-g)" />
      <path
        d="M24 9L37 14.5V23.5C37 31 31.4 36.8 24 39C16.6 36.8 11 31 11 23.5V14.5L24 9Z"
        fill="#052E16"
        fillOpacity="0.45"
        stroke="#FCD34D"
        strokeWidth="2"
      />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill="#ECFDF5"
        fontFamily="sans-serif"
        fontSize="11"
        fontWeight="bold"
      >
        IC
      </text>
    </svg>
  )
}

export function OrganizationLogo({ org, name, size = 48 }: OrganizationLogoProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const isDarkBg = org === 'aspirasys'

  return (
    <div
      className="rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center shadow-md"
      style={{
        width: size,
        height: size,
        border: '1px solid rgba(255,255,255,0.16)',
        background: imgFailed ? 'rgba(17,24,39,0.8)' : isDarkBg ? '#0A2538' : '#FFFFFF',
      }}
      title={name}
    >
      {!imgFailed ? (
        <img
          src={LOCAL_LOGO_PATHS[org]}
          alt={`${name} logo`}
          className={isDarkBg ? 'w-full h-full object-cover' : 'w-full h-full object-contain p-1'}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <FallbackEmblem org={org} />
      )}
    </div>
  )
}

export function getOrgKey(name: string): OrgLogoKey {
  const lower = name.toLowerCase()
  if (lower.includes('aspirasys')) return 'aspirasys'
  if (lower.includes('srm')) return 'srmist'
  if (lower.includes('islamiah')) return 'islamiah'
  return 'colan'
}
