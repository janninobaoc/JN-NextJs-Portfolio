"use client";

import { useEffect, useRef } from "react";
import { type LucideIcon } from "lucide-react";
import { type IconType } from "react-icons";

type AutomationBadge = {
    name: string;
    icon: IconType;
};

type AutomationItem = {
    title: string;
    description: string;
    badges: (string | AutomationBadge)[];
    icon?: LucideIcon | IconType;
    video?: string;
    image?: string;
};

type StackCardProps = AutomationItem & {
    category: string;
    index: number;
    isDark: boolean;
};

export default function Automation({ title, description, badges, icon: Icon, video, image, category, index, isDark }: StackCardProps) {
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

    return (
        <div ref={wrapperRef} className="sticky">
            <article
                ref={cardRef}
                className={`origin-top rounded-3xl border p-4 sm:p-5 text-left shadow-[0_-10px_30px_rgba(0,0,0,0.25)] ${line} ${isDark ? "bg-[#07070f] text-white" : "bg-white text-gray-900"}`}
            >
                <header className="mb-4 flex items-center gap-3">
                    <span className="text-4xl sm:text-5xl font-black leading-none bg-gradient-to-b from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${muted}`}>{category}</p>
                        <h4 className="text-base sm:text-xl font-black uppercase leading-tight">{title}</h4>
                    </div>
                </header>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_3fr]">
                    <div className={`order-2 flex flex-col justify-between gap-6 rounded-2xl border p-4 lg:order-1 ${line}`}>
                        <p className="text-[13px] leading-relaxed">{description}</p>
                        <ul className="flex flex-wrap gap-2">
                            {badges.map((badge) => {
                                const name = typeof badge === "string" ? badge : badge.name;
                                const BadgeIcon = typeof badge === "string" ? null : badge.icon;

                                return (
                                    <li key={name} className="inline-flex items-center gap-1.5 rounded-full bg-[#a855f7]/15 px-3 py-1 text-[11px] font-semibold ">
                                        {BadgeIcon && <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                                        <span className="text-[#a855f7]"> {name} </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="relative order-1 flex aspect-video flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/30 lg:order-2 lg:aspect-auto lg:min-h-[320px]">
                        {video ? (
                            <video
                                src={video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="metadata"
                                className="absolute inset-0 h-full w-full object-cover object-top"
                            />
                        ) : image ? (
                            <img
                                src={image}
                                alt={`${title} workflow`}
                                className="absolute inset-0 h-full w-full object-fit object-top"
                            />
                        ) : (
                            <>
                                {Icon && <Icon className="h-16 w-16 text-[#a855f7]" aria-hidden="true" />}
                                <span className={`text-xs ${muted}`}>Sample visual preview</span>
                            </>
                        )}
                    </div>
                </div>
            </article>
        </div>
    );
}