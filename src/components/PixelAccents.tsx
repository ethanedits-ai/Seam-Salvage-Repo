import React from 'react';

export const PixelScissors: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="2" width="3" height="3" fill="#B8FF3C" />
    <rect x="2" y="11" width="3" height="3" fill="#B8FF3C" />
    <rect x="3" y="3" width="1" height="1" fill="#090C12" />
    <rect x="3" y="12" width="1" height="1" fill="#090C12" />
    <rect x="5" y="4" width="2" height="2" fill="#94A3B8" />
    <rect x="5" y="10" width="2" height="2" fill="#94A3B8" />
    <rect x="7" y="6" width="2" height="4" fill="#CBD5E1" />
    <rect x="9" y="5" width="2" height="2" fill="#E2E8F0" />
    <rect x="9" y="9" width="2" height="2" fill="#E2E8F0" />
    <rect x="11" y="3" width="3" height="2" fill="#F8FAFC" />
    <rect x="11" y="11" width="3" height="2" fill="#F8FAFC" />
  </svg>
);

export const PixelSpool: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="3" y="2" width="10" height="2" fill="#64748B" />
    <rect x="3" y="12" width="10" height="2" fill="#64748B" />
    <rect x="4" y="4" width="8" height="8" fill="#38BDF8" />
    <rect x="4" y="6" width="8" height="1" fill="#BAE6FD" />
    <rect x="4" y="9" width="8" height="1" fill="#0284C7" />
    <rect x="12" y="8" width="2" height="3" fill="#B8FF3C" />
    <rect x="13" y="11" width="2" height="1" fill="#B8FF3C" />
  </svg>
);

export const PixelHeart: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 14 12"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="1" width="3" height="1" fill="#F43F8E" />
    <rect x="9" y="1" width="3" height="1" fill="#F43F8E" />
    <rect x="1" y="2" width="5" height="2" fill="#F43F8E" />
    <rect x="8" y="2" width="5" height="2" fill="#F43F8E" />
    <rect x="1" y="4" width="12" height="2" fill="#F43F8E" />
    <rect x="2" y="6" width="10" height="2" fill="#F43F8E" />
    <rect x="4" y="8" width="6" height="2" fill="#F43F8E" />
    <rect x="6" y="10" width="2" height="1" fill="#F43F8E" />
    <rect x="2" y="2" width="1" height="2" fill="#FBCFE8" />
  </svg>
);

export const PixelCassette: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="1" y="3" width="14" height="10" fill="#1E293B" />
    <rect x="2" y="4" width="12" height="6" fill="#0F172A" />
    <rect x="3" y="5" width="10" height="1" fill="#B8FF3C" />
    <rect x="4" y="7" width="2" height="2" fill="#38BDF8" />
    <rect x="10" y="7" width="2" height="2" fill="#38BDF8" />
    <rect x="6" y="7" width="4" height="2" fill="#475569" />
    <rect x="3" y="11" width="10" height="2" fill="#F43F8E" />
  </svg>
);

export const PixelSafetyPin: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="6" width="2" height="4" fill="#94A3B8" />
    <rect x="4" y="5" width="8" height="1" fill="#E2E8F0" />
    <rect x="4" y="10" width="8" height="1" fill="#CBD5E1" />
    <rect x="11" y="5" width="3" height="6" fill="#38BDF8" />
    <rect x="12" y="7" width="1" height="2" fill="#090C12" />
  </svg>
);

export const PixelSparkle: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="5" y="1" width="2" height="10" fill="#B8FF3C" />
    <rect x="1" y="5" width="10" height="2" fill="#B8FF3C" />
    <rect x="4" y="4" width="4" height="4" fill="#38BDF8" />
  </svg>
);
