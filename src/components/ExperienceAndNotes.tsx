import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { DISPATCHES, EXPERIENCES, PROFILE, VERIFIED_PROFILES } from '../data/profile';
import { EASE_OUT, SPRING_CRISP, VIEWPORT_ONCE } from '../lib/motion';
import { MaskedHeading } from './MaskedHeading';

/**
 * Unslopped Experience, Verified Profiles, and Technical Writing section.
 * Uses pure Motion.dev (framer-motion) reveals and smooth AnimatePresence accordions.
 */
export function ExperienceAndNotes() {
  const [openIdx, setOpenIdx] = useState<string>('01');

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-24 pb-32 sm:py-32 sm:pb-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-[#f2efe9]/10 pb-4 font-mono-tech text-xs text-[#847f77]">
          <span className="text-[#c8a96a]">Experience & credentials</span>
          <span>Click a role to expand</span>
        </div>

        <MaskedHeading
          lines={['Experience and live profiles']}
          className="font-display text-4xl font-semibold leading-[0.98] text-[#f2efe9] sm:text-6xl"
        />

        {/* Experience Accordions */}
        <div className="mt-12 space-y-4">
          {EXPERIENCES.map((exp, i) => {
            const isOpen = openIdx === exp.index;
            return (
              <motion.article
                key={exp.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
                className={`overflow-hidden rounded-2xl border bg-[#121116] transition-[border-color] duration-200 ${
                  isOpen ? 'border-[#c8a96a]/45' : 'border-[#f2efe9]/8 hover:border-[#f2efe9]/18'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? '' : exp.index)}
                  className="flex w-full flex-col justify-between gap-4 px-5 py-6 text-left sm:flex-row sm:items-center sm:px-8"
                >
                  <div>
                    <div className="font-mono-tech text-xs text-[#847f77]">
                      {exp.period} · {exp.location}
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#f2efe9] sm:text-3xl">
                      {exp.org}
                    </h3>
                    <div className="mt-0.5 text-sm text-[#c8a96a]">{exp.role}</div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#f2efe9]/12 px-3 py-1.5 font-mono-tech text-xs text-[#b9b4ab] transition-colors">
                    <span>{isOpen ? 'Collapse' : 'Expand'}</span>
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={SPRING_CRISP}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-3 border-t border-[#f2efe9]/8 px-5 pb-6 pt-5 sm:px-8 md:grid-cols-2">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-sm leading-relaxed text-[#b9b4ab]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8a96a]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* Verified Profiles */}
        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#f2efe9]/10 pb-3 font-mono-tech text-xs">
            <span className="text-[#c8a96a]">Verified profiles</span>
            <span className="text-[#847f77]">CodeChef global rank {PROFILE.codechefGlobalRank}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VERIFIED_PROFILES.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#f2efe9]/8 bg-[#121116] p-5 transition-[border-color] duration-200 hover:border-[#c8a96a]/45"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono-tech text-xs text-[#c8a96a]">
                    {item.rank}
                    {item.suit}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#847f77] transition-colors group-hover:text-[#f2efe9]"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="my-5">
                  <div className="font-mono-tech text-xs text-[#847f77]">{item.platform}</div>
                  <div className="mt-1 font-display text-2xl font-semibold leading-tight text-[#f2efe9]">
                    {item.headlineStat}
                  </div>
                  <div className="mt-1 text-xs text-[#b9b4ab]">{item.subStat}</div>
                </div>

                <div className="truncate border-t border-[#f2efe9]/8 pt-3 font-mono-tech text-xs text-[#847f77] group-hover:text-[#b9b4ab]">
                  {item.handle}
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Featured Writing */}
        <div className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#f2efe9]/10 pb-3 font-mono-tech text-xs">
            <span className="text-[#c8a96a]">Featured technical writing</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="nav-kinetic-link text-[#b9b4ab]"
            >
              LinkedIn profile ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {DISPATCHES.map((post, i) => (
              <motion.a
                key={post.index}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE_OUT }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#f2efe9]/8 bg-[#121116] p-6 transition-[border-color] duration-200 hover:border-[#c8a96a]/45 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono-tech text-xs text-[#847f77]">
                    <span className="text-[#c8a96a]">{post.styleTag}</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-[#f2efe9] sm:text-3xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#b9b4ab]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#f2efe9]/8 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#f2efe9]/10 bg-[#09090b] px-2.5 py-1 font-mono-tech text-xs text-[#b9b4ab]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#c8a96a] group-hover:text-[#f2efe9]">
                    Read post
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
