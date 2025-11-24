import { motion } from 'framer-motion'

interface HeroBackgroundProps {
  mousePosition: { x: number; y: number }
}

export function HeroBackground({ mousePosition }: HeroBackgroundProps) {
  return (
    <>
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,255,255,0.08) 0%, transparent 50%)`
        }}
      />

      <div 
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="absolute inset-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grid-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
            </linearGradient>
            
            <pattern id="heating-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <circle cx="0" cy="0" r="1.5" fill="rgba(255,255,255,0.15)" />
              <circle cx="40" cy="40" r="1" fill="rgba(255,255,255,0.1)" />
            </pattern>

            <pattern id="heating-dots" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="rgba(255,255,255,0.1)" />
              <circle cx="10" cy="50" r="1" fill="rgba(255,255,255,0.06)" />
              <circle cx="50" cy="10" r="1" fill="rgba(255,255,255,0.06)" />
            </pattern>

            <radialGradient id="glow-gradient" cx="50%" cy="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            <radialGradient id="flame-gradient" cx="50%" cy="100%">
              <stop offset="0%" stopColor="rgba(255,140,0,0.4)" />
              <stop offset="50%" stopColor="rgba(255,100,0,0.2)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="blur-light">
              <feGaussianBlur stdDeviation="8"/>
            </filter>
          </defs>

          <rect width="100%" height="100%" fill="url(#heating-grid)" />
          <rect width="100%" height="100%" fill="url(#heating-dots)" />

          <g opacity="0.3">
            <motion.circle
              cx="15%"
              cy="20%"
              r="150"
              fill="url(#glow-gradient)"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.circle
              cx="85%"
              cy="30%"
              r="200"
              fill="url(#glow-gradient)"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <motion.circle
              cx="50%"
              cy="80%"
              r="180"
              fill="url(#glow-gradient)"
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </g>

          <g opacity="0.15">
            {[...Array(12)].map((_, i) => (
              <motion.path
                key={`flow-${i}`}
                d={`M ${(i * 100) % 120} ${(i * 80) % 100} Q ${((i * 100) % 120) + 40} ${((i * 80) % 100) + 60} ${((i * 100) % 120) + 80} ${((i * 80) % 100) + 20}`}
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                filter="url(#glow)"
                animate={{
                  pathLength: [0, 1],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5
                }}
              />
            ))}
          </g>

          <motion.g opacity="0.2">
            {[...Array(20)].map((_, i) => (
              <motion.circle
                key={`particle-${i}`}
                cx={`${(i * 15 + 10) % 100}%`}
                cy={`${(i * 23 + 15) % 100}%`}
                r="3"
                fill="rgba(255,255,255,0.4)"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.2
                }}
              />
            ))}
          </motion.g>

          <g opacity="0.12">
            {[...Array(8)].map((_, i) => (
              <motion.ellipse
                key={`flame-${i}`}
                cx={`${15 + i * 12}%`}
                cy="95%"
                rx="40"
                ry="80"
                fill="url(#flame-gradient)"
                filter="url(#blur-light)"
                animate={{
                  ry: [60, 100, 60],
                  opacity: [0.3, 0.6, 0.3],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4
                }}
              />
            ))}
          </g>

          <g opacity="0.08">
            {[...Array(30)].map((_, i) => {
              const x = (i * 27 + 10) % 100
              const y = (i * 19 + 20) % 80
              return (
                <motion.line
                  key={`wave-${i}`}
                  x1={`${x}%`}
                  y1={`${y}%`}
                  x2={`${x + 5}%`}
                  y2={`${y}%`}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{
                    x1: [`${x}%`, `${x + 3}%`, `${x}%`],
                    x2: [`${x + 5}%`, `${x + 8}%`, `${x + 5}%`],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 3 + (i % 4) * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.15
                  }}
                />
              )
            })}
          </g>

          <g opacity="0.1">
            {[...Array(6)].map((_, i) => (
              <motion.circle
                key={`heat-wave-${i}`}
                cx="50%"
                cy="50%"
                r={100 + i * 80}
                fill="none"
                stroke="rgba(255,200,100,0.3)"
                strokeWidth="2"
                animate={{
                  r: [100 + i * 80, 140 + i * 80],
                  opacity: [0.3, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.7
                }}
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-white/10 to-transparent blur-3xl rounded-full transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-white/5 to-transparent blur-3xl rounded-full transform -translate-x-1/3 translate-y-1/3" />

      <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
      
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`float-icon-${i}`}
            className="absolute w-12 h-12 md:w-16 md:h-16 opacity-5"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
              rotate: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
          >
            <svg viewBox="0 0 64 64" fill="currentColor" className="w-full h-full text-primary-foreground">
              {i % 5 === 0 && (
                <g>
                  <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="3" />
                  <circle cx="32" cy="32" r="4" fill="currentColor" />
                  <path d="M 32 12 L 32 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 32 40 L 32 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 12 32 L 24 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 40 32 L 52 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </g>
              )}
              {i % 5 === 1 && (
                <g>
                  <rect x="16" y="12" width="32" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <line x1="28" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="2" />
                  <line x1="28" y1="44" x2="36" y2="44" stroke="currentColor" strokeWidth="2" />
                </g>
              )}
              {i % 5 === 2 && (
                <g>
                  <path d="M 20 32 Q 20 16, 32 16 Q 44 16, 44 32 Q 44 48, 32 48 Q 20 48, 20 32" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="32" r="6" fill="currentColor" />
                  <path d="M 26 26 L 38 26" stroke="currentColor" strokeWidth="2" />
                  <path d="M 26 38 L 38 38" stroke="currentColor" strokeWidth="2" />
                </g>
              )}
              {i % 5 === 3 && (
                <g>
                  <path d="M 32 12 L 48 32 L 32 52 L 16 32 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M 28 28 L 36 36" stroke="currentColor" strokeWidth="2" />
                  <path d="M 36 28 L 28 36" stroke="currentColor" strokeWidth="2" />
                </g>
              )}
              {i % 5 === 4 && (
                <g>
                  <circle cx="32" cy="24" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
                  <rect x="24" y="32" width="16" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <line x1="28" y1="38" x2="36" y2="38" stroke="currentColor" strokeWidth="2" />
                  <line x1="28" y1="44" x2="36" y2="44" stroke="currentColor" strokeWidth="2" />
                </g>
              )}
            </svg>
          </motion.div>
        ))}
      </div>
    </>
  )
}
