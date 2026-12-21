import { Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import IconLink from "@/components/ui/IconLink";
import { emailComposeUrl, portraitUrl, social } from "@/lib/data";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="pb-8 pt-10 sm:pt-16 lg:pb-12 lg:pt-20"
    >
      <Container>
        {/*
         * Explicit grid placement rather than order utilities, so the DOM order
         * (portrait, then text) is also the mobile reading order.
         */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="w-44 overflow-hidden rounded-[2rem] border border-line bg-accent-soft shadow-lift sm:w-52 lg:col-start-2 lg:row-start-1 lg:w-72 xl:w-80">
            <Image
              src={portraitUrl}
              alt={`Portrait of ${site.name}`}
              width={720}
              height={960}
              priority
              sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 18rem, 13rem"
              className="block h-auto w-full"
            />
          </div>

          <div className="max-w-prose lg:col-start-1 lg:row-start-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-ink-muted shadow-soft">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              MS Computer Science, NC State · May 2027
            </p>

            <h1
              id="hero-heading"
              className="mt-5 text-3xl font-bold sm:text-4xl"
            >
              {site.name}
            </h1>

            <p className="mt-6 max-w-[38rem] text-lg text-ink-muted">
              I&apos;m a Master&apos;s student in Computer Science at NC State,
              graduating in May 2027. I like solving problems by building tools
              people actually use. I&apos;m looking for full time roles in
              AI, ML, software, and data.
            </p>
            <p className="mt-3 max-w-[38rem] text-lg text-ink-muted">
              As a Research Associate at the iEXCEL Lab, I build pipelines and
              interactive tools for analyzing research data, and I mentor six
              undergraduates. Before that I worked on LLM and ETL pipelines,
              computer vision, and full stack apps through research at NC State
              and internships in India.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">View my work</Button>
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
            </div>

            <ul className="mt-8 flex items-center gap-5">
              <li>
                <IconLink href={social.github} label="GitHub" icon={Github} />
              </li>
              <li>
                <IconLink
                  href={social.linkedin}
                  label="LinkedIn"
                  icon={Linkedin}
                />
              </li>
              <li>
                <IconLink href={emailComposeUrl} label="Email" icon={Mail} />
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
