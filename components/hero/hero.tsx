import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";

import { FancyText } from "@/components/ui/fancy-text";
import { DiscordStatus } from "../discord/discord-status";
import RealAudio from "@/components/music/music-player";


export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Steve
            </p>

            <FancyText
              className="text-5xl leading-none font-black md:text-7xl text-black/10 dark:text-white/10"
              fillClassName="text-black dark:text-white"
              stagger={0.06}
              duration={1.2}
              delay={0.2}
            >
              Welcome !
            </FancyText>

            <FancyText
              className="text-2xl leading-none font-black text-black/10 dark:text-white/10"
              fillClassName="text-black dark:text-white"
              stagger={0.06}
              duration={1.2}
              delay={0.2}
            >
              To my personal website.
            </FancyText>
            <HeroCtas />
            <DiscordStatus/>
          </FadeIn>

          <RealAudio />
        </div>
      </div>
    </section>
  );
}
