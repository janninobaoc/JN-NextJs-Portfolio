"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { useTheme } from "next-themes";
import { techStacks } from "@/lib/data";

interface CardProjectProps {
  img: string;
  title: string;
  description: string;
  link?: string;
  github?: string;
  techStack?: Array<string>;
  features: Array<string>;
  id?: string | number;
  category?: string;
  index: number;
}

const getDomain = (url?: string) => {
  try {
    return url ? new URL(url).hostname.replace("www.", "") : "";
  } catch {
    return "";
  }
};

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const getTechIcon = (name: string) =>
  techStacks.find((s) => normalize(s.language) === normalize(name))?.icon;

const CardProject: React.FC<CardProjectProps> = ({
  img, title, description, link, techStack = [], id, category = "Web Project", index,
}) => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  // Shrink and dim this card as the next one slides over it
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    if (!wrapper || !card) return;

    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    const update = () => {
      frame = 0;

      // Tall cards get a lower "top", so their bottom can be read before pinning
      const baseTop = 80 + Math.min(index, 5) * 10;
      const top = Math.min(baseTop, window.innerHeight - wrapper.offsetHeight - 12);
      wrapper.style.top = `${top}px`;

      const next = wrapper.nextElementSibling;
      let progress = 0;
      if (motionOk.matches && next) {
        const rect = wrapper.getBoundingClientRect();
        const covered = rect.bottom - next.getBoundingClientRect().top;
        progress = Math.min(Math.max(covered / rect.height, 0), 1);
      }
      card.style.transform = `scale(${1 - progress * 0.05})`;
      card.style.filter = `brightness(${1 - progress * 0.4})`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Recalculate when images or videos change the card's height
    const observer = new ResizeObserver(schedule);
    observer.observe(wrapper);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [index]);

  const muted = isDark ? "text-gray-400" : "text-gray-600";
  const line = isDark ? "border-white/15" : "border-black/15";
  const pill = `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors hover:border-[#a855f7] ${line}`;

  return (
    <div ref={wrapperRef} className="sticky">
      <article
        ref={cardRef}
        className={`origin-top rounded-3xl border p-4 sm:p-5 shadow-[0_-10px_30px_rgba(0,0,0,0.25)] ${line} ${isDark ? "bg-[#07070f] text-white" : "bg-white text-gray-900"
          }`}
      >
        {/* Number, title and buttons */}
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="text-4xl sm:text-5xl font-black leading-none bg-gradient-to-b from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 text-left">
              <p className={`text-[10px] font-bold uppercase tracking-widest ${muted}`}>{category}</p>
              <h3 className="text-base sm:text-xl font-black uppercase leading-tight">{title}</h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {id && (
              <Link href={`/project/${id}`} className={pill}>
                Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {link && (
              <a href={link} target="_blank" rel="noopener noreferrer" className={pill}>
                Live Project <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Info panel and screenshot */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr]">
          <div className={`order-2 flex flex-col justify-between gap-6 rounded-2xl border p-4 text-left lg:order-1 ${line}`}>
            <p className="text-sm leading-relaxed line-clamp-6">{description}</p>
            <div>
              <ul className="flex flex-wrap gap-2">
                {techStack.slice(0, 4).map((tech) => {
                  const icon = getTechIcon(tech);

                  return (
                    <li key={tech} className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7]/15 px-3 py-1 text-[11px] font-semibold text-[#a855f7]">
                      {icon && <img src={icon} alt="" className="h-3.5 w-3.5 shrink-0 object-contain" />}
                      {tech}
                    </li>
                  );
                })}
              </ul>
              {link && (
                <p className={`mt-4 truncate text-[10px] font-bold uppercase tracking-widest ${muted}`}>
                  {getDomain(link)}
                </p>
              )}
            </div>
          </div>

          <div className="relative order-1 aspect-video overflow-hidden rounded-2xl lg:order-2">
            <Image
              src={img}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </article>
    </div>
  );
};

export default CardProject;