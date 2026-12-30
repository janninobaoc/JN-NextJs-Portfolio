"use client";

import { useTheme } from "next-themes";
import ThemedGradient from "./ThemedGradient";
import { expertise } from "@/lib/data"
 
// Card tints alternate between indigo and purple
const TINTS = [
    "from-[#6366f1]/15 hover:border-[#6366f1]/70 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]",
    "from-[#a855f7]/15 hover:border-[#a855f7]/70 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
];

export default function Expertise() {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    return (
        <section id="Expertise" className="px-[5%] lg:px-[10%] py-16">
            <h2 className="mb-8 font-black uppercase leading-[1.1] tracking-[-1.5px] text-[clamp(28px,4.4vw,60px)]">
                <span className="pr-[0.05em] text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                    How I
                </span>{" "}
                <span className="pr-[0.05em]">
                    <ThemedGradient>Can Help.</ThemedGradient>
                </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {expertise.map(({ title, text }, i) => (
                    <div key={title} data-aos="fade-up" data-aos-delay={(i % 3) * 100}>
                        <article
                            className={`h-full rounded-2xl border bg-gradient-to-br to-transparent p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${TINTS[i % 2]} ${isDark ? "border-white/10" : "border-black/10"}`}
                        >
                            <span className={`text-xs font-bold tracking-widest ${i % 2 ? "text-[#a855f7]" : "text-[#6366f1]"}`}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className={`mt-4 text-lg font-extrabold leading-snug ${isDark ? "text-white" : "text-gray-900"}`}>
                                {title}
                            </h3>
                            <p className={`mt-3 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                {text}
                            </p>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}