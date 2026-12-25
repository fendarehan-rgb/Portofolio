import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap } from '../../animations/gsapConfig'
import { motion } from '../../config/motion'
import { profile } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { InteractivePortrait } from '../InteractivePortrait/InteractivePortrait'

const personal = [
  { label: 'Nickname', value: profile.nickname },
  { label: 'Born', value: `${profile.birthPlace}, ${profile.birthDate}` },
  { label: 'Lives in', value: profile.location },
]

const lists = [
  { label: 'Experience', items: profile.experience },
  { label: 'Activities', items: profile.activities },
  { label: 'Skills', items: profile.skills },
  { label: 'Interests', items: profile.interests },
]

/** Editorial identity spread: portrait on one side, metadata on the other. */
export function Profile() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion) return
      ensureGsapRegistered()
      gsap.utils.toArray<HTMLElement>('.profile-reveal', rootRef.current).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: motion.distance.medium },
          {
            opacity: 1,
            y: 0,
            duration: motion.duration.slow,
            ease: motion.ease.smooth,
            scrollTrigger: { trigger: el, start: motion.scroll.revealStart, once: true },
          },
        )
      })
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  )

  return (
    <div
      ref={rootRef}
      className="grid grid-cols-1 gap-12 border-t border-[var(--line)] pt-12 md:grid-cols-12"
    >
      <div className="profile-reveal mx-auto w-full max-w-[26rem] md:col-span-5 md:mx-0 md:max-w-none">
        <InteractivePortrait
          normalSrc={profile.portrait.normal}
          alternateSrc={profile.portrait.alternate}
          alt={profile.portrait.alt}
        />
      </div>

      <div className="space-y-12 md:col-span-6 md:col-start-7">
        <div className="profile-reveal space-y-6">
          <h3 className="meta-label">Identity</h3>
          <p className="font-display-section break-words text-[var(--ink)]">{profile.name}</p>
          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {personal.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="meta-label">{item.label}</dt>
                <dd className="text-[0.96rem] text-[var(--ink)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="profile-reveal space-y-4">
          <h3 className="meta-label">Education</h3>
          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {profile.education.map((edu) => (
              <li key={`${edu.school}-${edu.level}`} className="space-y-1 py-4">
                <p className="text-[1.05rem] text-[var(--ink)]">{edu.school}</p>
                <p className="text-[0.9rem] text-[var(--ink-secondary)]">
                  {edu.level} · {edu.major}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="profile-reveal grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          {lists.map((list) => (
            <div key={list.label} className="space-y-3 border-t border-[var(--line)] pt-4">
              <h3 className="meta-label">{list.label}</h3>
              <ul className="space-y-1.5 text-[0.94rem] text-[var(--ink)]">
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
