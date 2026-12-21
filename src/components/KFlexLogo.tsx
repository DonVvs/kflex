interface KFlexLogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

/**
 * Exact 1:1 vector geometry extracted directly from Kflex's original logo_final.cdr.
 * Official brand colors: #E30016 (Signal Red) + #868789 (Industrial Slate Gray) on light surfaces;
 * #E30016 + #F3F4F6 on dark surfaces.
 */
export function KFlexLogo({ variant = 'light', className = 'h-7 w-auto' }: KFlexLogoProps) {
  const grayFill = variant === 'dark' ? '#F3F4F6' : '#868789'
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 291"
      role="img"
      aria-label="Kflex"
      className={className}
    >
      <g fill={grayFill}>
        <path d="M 354.23 128.7 L 259.74 128.7 L 259.74 173.93 L 334.44 173.93 L 334.44 211.68 L 259.74 211.68 L 259.74 290.62 L 210.63 290.62 L 210.63 88.78 L 354.23 88.78 L 354.23 128.7 Z M 426.4 250.69 L 506.65 250.69 L 506.65 290.62 L 378.45 290.62 L 378.45 88.78 L 426.4 88.78 L 426.4 250.69 Z M 675.12 127.24 L 578.87 127.24 L 578.87 168.63 L 654.58 168.63 L 654.58 206.63 L 578.87 206.63 L 578.87 250.69 L 675.12 250.69 L 675.12 290.62 L 530.78 290.62 L 530.78 88.78 L 675.12 88.78 L 675.12 127.24 Z" />
        <path d="M 887.48 290.77 L 828.63 223.27 L 858.31 191.35 L 940.63 290.91 L 887.48 290.77 Z" />
        <path d="M 749.55 290.06 L 808.4 222.57 L 779.66 190.65 L 696.4 290.21 L 749.55 290.06 Z" />
      </g>
      <g fill="#E30016">
        <path d="M 114.86 88.77 L 179.87 88.77 L 98.5 183.21 L 185.94 290.57 L 119.07 290.57 L 39.0 188.82 L 114.86 88.77 Z" />
        <path d="M 0 88.64 L 51.07 88.64 L 51.07 290.7 L 0 290.7 L 0 88.64 Z" />
        <path d="M 818.81 209.75 L 1000 0 L 815.95 139.99 L 752.27 72.54 L 697.94 72.7 L 818.81 209.75 Z" />
      </g>
    </svg>
  )
}
