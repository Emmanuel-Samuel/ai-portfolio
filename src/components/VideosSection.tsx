"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight } from "lucide-react";
import { videoChannel } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const VideosSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const fadeIn = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 };

  return (
    <section id="videos" className="section-padding relative z-10 scroll-mt-28">
      <div className="container-narrow" ref={ref}>
        <motion.div
          initial={fadeIn}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mbe-16 flex flex-col items-center"
        >
          <div className="inline-flex items-center px-3 py-1.5 rounded-full glass-subtle border border-primary/20 text-xs font-mono text-primary mbe-6">
            Videos
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mbe-6 text-balance">
            Explaining AI <span className="text-gradient">on video</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-xl text-lg text-pretty">
            Alongside my engineering work I run {videoChannel.name}, where I take apart AI, security and Web3 news for
            developers and anyone curious about how this technology really works.
          </p>
        </motion.div>

        <motion.div
          initial={fadeIn}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: shouldReduceMotion ? 0 : 0.15, duration: shouldReduceMotion ? 0.2 : 0.6 }}
          className="max-w-5xl 2xl:max-w-7xl mx-auto"
        >
          <SpotlightCard className="w-full relative bg-background dark:bg-background border-black/10 dark:border-white/10 backdrop-blur-none backdrop-saturate-100">
            {/* Two columns that stack on their own once the panel is too narrow for both. */}
            <div className="flex flex-wrap gap-10 lg:gap-14 p-6 sm:p-8 lg:p-12">
              <div className="grow-[999] basis-0 [min-inline-size:min(100%,26rem)]">
                <span className="text-xs font-mono uppercase tracking-widest text-primary mbe-3 block">
                  {videoChannel.tagline}
                </span>
                <h3 className="text-3xl font-bold tracking-tight leading-tight mbe-4">{videoChannel.name}</h3>
                <p className="text-base text-muted-foreground leading-relaxed text-pretty mbe-8 max-w-[65ch]">
                  {videoChannel.summary}
                </p>

                <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mbe-4">
                  What viewers get
                </h4>
                <ul className="flex flex-col gap-3 mbe-8 max-w-[65ch]">
                  {videoChannel.viewerValue.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] px-5 py-4 text-sm leading-relaxed text-foreground/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-2" aria-label="Topics">
                  {videoChannel.topics.map((topic) => (
                    <li
                      key={topic}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-primary/10 text-primary border border-primary/20"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grow basis-72">
                <h4 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mbe-4">
                  Watch and follow
                </h4>
                <ul className="flex flex-col gap-3">
                  {videoChannel.platforms.map((platform) => (
                    <li key={platform.name}>
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 rounded-xl border border-black/10 dark:border-white/10 px-5 py-4 transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98] motion-safe:transition-[scale,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span className="flex flex-col">
                          <span className="text-lg font-semibold tracking-tight">{platform.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {videoChannel.handle} · {platform.format}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="w-5 h-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          aria-hidden="true"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default VideosSection;
