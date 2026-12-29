"use client";

import { useState, useEffect, memo } from "react";
import { Mail, Sparkles, Medal, BriefcaseBusiness, CodeXml, LayoutTemplate, BrainCircuit, Plug, Workflow, Filter } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from 'next-themes';
import ThemedGradient from "./ThemedGradient";
import HeroBgHeading from "./HeroBgHeading";
const StatusBadge = memo(() => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    return (
        <div className="block w-full sm:inline-block sm:w-auto animate-float lg:mx-0" data-aos="zoom-in" data-aos-delay="400">
            <div className="relative group flex flex-col sm:flex-row items-center justify-center gap-2">
                <div className="hidden sm:block absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-full blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>

                <div
                    className={`relative px-3 sm:px-4 py-2 rounded-full backdrop-blur-xl border transition-colors
                ${isDark ? 'bg-black/40 border-white/10' : 'bg-white/40 border-black/10'}
            `}
                >
                    <ThemedGradient className="whitespace-nowrap sm:text-sm text-[1rem] font-medium flex items-center">
                        <Medal className="sm:w-4 sm:h-4 w-3 h-3 mr-2 text-blue-400" />
                        2+ years of experience
                    </ThemedGradient>
                </div>
                <div
                    className={`relative px-3 sm:px-4 py-2 rounded-full backdrop-blur-xl border transition-colors
                ${isDark ? 'bg-black/40 border-white/10' : 'bg-white/40 border-black/10'}
            `}
                >
                    <ThemedGradient className="whitespace-nowrap sm:text-sm text-[1rem] font-medium flex items-center">
                        <Sparkles className="sm:w-4 sm:h-4 w-3 h-3 mr-2 text-blue-400" />
                        Ready to Innovate
                    </ThemedGradient>
                </div>
            </div>
        </div>
    );
});

const MAIN_TITLES = [
    ["Software", "Developer"],
    ["Frontend", "Developer"],
    ["PHP/Laravel", "Developer"],
    ["AI", "Automation"],
];

const MainTitle = memo(() => {

    return (
        <div className="space-y-2 text-center lg:text-left" data-aos="fade-up" data-aos-delay="600">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">Hello, I'm</span>
                <span className="block mt-2 text-gray-200">
                    <ThemedGradient>
                        Jan Niño Baoc
                    </ThemedGradient>
                </span>
            </h2>
        </div>
    );
});


const TechStack = ({ label, icon: Icon }: { label: string; icon: React.ElementType }) => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    return (
        <div
            className={`flex items-center justify-center gap-2 px-2 py-2 rounded-full backdrop-blur-sm border text-[11px] sm:text-[12px] transition-colors ${isDark ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-black/5 border-black/20 hover:bg-black/10"
                }`}
        >
            <Icon className="h-3 w-3 text-[#a855f7]" />
            <ThemedGradient>{label}</ThemedGradient>
        </div>
    );
};

const CTAButton = memo(({ href, text, icon: Icon }: { href: string; text: string; icon: any }) => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    const buttonBg = isDark
        ? "bg-[#030014]"
        : "bg-white shadow-sm";

    const borderColor = isDark
        ? "border-white/10"
        : "border-black/10";

    const iconColor = isDark
        ? "text-gray-200"
        : "text-gray-800";

    const iconHover = isDark
        ? "group-hover:text-white"
        : "group-hover:text-black";

    const glowOpacity = isDark
        ? "opacity-50 group-hover:opacity-90"
        : "opacity-30 group-hover:opacity-60";

    const gradientOuter = isDark
        ? "from-[#4f52c9] to-[#8644c5]"
        : "from-[#a3a3ff] to-[#c084fc]";

    const gradientOverlay = isDark
        ? "from-[#4f52c9]/20 to-[#8644c5]/20"
        : "from-[#a3a3ff]/20 to-[#c084fc]/20";

    const textGradient = isDark
        ? "from-gray-200 to-white"
        : "from-black to-gray-700";

    return (
        <a href={href}>
            <button className="group relative w-[160px]">
                <div
                    className={`absolute -inset-0.5 bg-gradient-to-r ${gradientOuter} rounded-xl blur-md ${glowOpacity} transition-all duration-700`}
                ></div>


                <div
                    className={`relative h-11 ${buttonBg} backdrop-blur-xl rounded-lg border ${borderColor} leading-none overflow-hidden`}
                >
                    <div
                        className={`absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r ${gradientOverlay}`}
                    ></div>

                    {/* Content */}
                    <span className="absolute inset-0 flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300">
                        <span
                            className={`bg-gradient-to-r ${textGradient} bg-clip-text text-transparent font-medium z-10`}
                        >
                            {text}
                        </span>
                        <Icon
                            className={`w-4 h-4 ${iconColor} ${iconHover} ${text === "Contact"
                                ? "group-hover:translate-x-1"
                                : "group-hover:translate-x-1"} transform transition-all duration-300 z-10`}
                        />
                    </span>
                </div>
            </button>
        </a>
    );
});

const TECH_STACK = [
    { label: "PHP & Laravel", icon: CodeXml },
    { label: "JavaScript & Next.js", icon: LayoutTemplate },
    { label: "API Integration", icon: Plug },
    { label: "Workflow Automation", icon: Workflow },
    { label: "Zapier, n8n & GHL", icon: Filter },
    { label: "AI Automation", icon: BrainCircuit },
];

const Home = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [titleIndex, setTitleIndex] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setTitleIndex((current) => (current + 1) % MAIN_TITLES.length);
        }, 3000);

        return () => window.clearInterval(interval);
    }, []);

    // Optimize AOS initialization
    useEffect(() => {
        const initAOS = () => {
            AOS.init({
                once: true,
                offset: 10,

            });
        };

        initAOS();
        window.addEventListener('resize', initAOS);
        return () => window.removeEventListener('resize', initAOS);
    }, []);

    useEffect(() => {
        setIsLoaded(true);
        return () => setIsLoaded(false);
    }, []);

    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";
    return (
        <div

            className="relative min-h-screen overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%]"
            id="Home"
        >
            <HeroBgHeading />
            <div
                className={`relative z-10 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"
                    }`}
            >
                <div className="container mx-auto min-h-screen pt-20 pb-10 lg:py-0 flex flex-col justify-center">
                    <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between lg:h-screen gap-6 sm:gap-10 lg:gap-12">
                        <div
                            className="w-full lg:w-[55%] xl:w-[60%] min-w-0 order-2 lg:order-1 text-center lg:text-left"
                            data-aos="fade-right"
                            data-aos-delay="200"
                        >
                            <div className="space-y-4 sm:space-y-5 xl:space-y-6">
                                <StatusBadge />
                                <MainTitle />
                                <p
                                    className="mx-auto lg:mx-0 max-w-full sm:max-w-lg xl:max-w-xl text-sm sm:text-base text-gray-400 font-light leading-[1.8] tracking-normal"
                                    data-aos="fade-up"
                                    data-aos-delay="1000"
                                >
                                    <ThemedGradient>
                                        Technology professional with nearly 3 years of software development experience,
                                        specializing in web development, system integration, and application development.
                                        Currently expanding into AI automation and business process automation using Zapier,
                                        n8n, GHL, and AI-powered tools to build smarter solutions and streamline business operations.
                                    </ThemedGradient>
                                </p>

                                <div className="flex flex-wrap justify-center lg:justify-start gap-3" data-aos="fade-up" data-aos-delay="1400">
                                    <CTAButton href="#Contact" text="Contact" icon={Mail} />
                                    <CTAButton href="#Portfolio" text="Projects" icon={BriefcaseBusiness} />
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 w-fit max-w-full mx-auto lg:mx-0 gap-2 sm:gap-3" data-aos="fade-up" data-aos-delay="1200">
                                    {TECH_STACK.map((tech) => (
                                        <TechStack key={tech.label} {...tech} />
                                    ))}
                                </div>  
                            </div>
                        </div>

                        <div
                            className="relative flex items-center justify-center w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-[45%] xl:w-[40%] lg:h-[600px] xl:h-[750px] order-1 lg:order-2"
                            data-aos="fade-left"
                            data-aos-delay="600"
                        >
                            <div className="relative w-full opacity-90">
                                <img
                                    src="/img/profiles/hero-profile.png"
                                    alt="Jan Niño Baoc"
                                    className="w-full [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
                                />
                                <h1
                                    className="absolute bottom-6 right-0 animate-[titleIn_500ms_ease-out] motion-reduce:animate-none text-right text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black uppercase leading-[0.95] tracking-tight text-[#f5ecd9] [filter:drop-shadow(0_8px_8px_rgba(0,0,0,0.5))]"
                                    aria-live="polite"
                                    aria-atomic="true"
                                >

                                    <span key={titleIndex} className="animate-[fadeIn_500ms_ease-in-out]">
                                        <span className="relative inline-block">
                                            <span className="absolute -inset-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] blur-2xl opacity-20" />
                                            <span className="relative whitespace-nowrap bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                                                <ThemedGradient>{MAIN_TITLES[titleIndex][0]}</ThemedGradient>
                                            </span>
                                        </span>
                                        <br />
                                        <span className="relative inline-block mt-2">
                                            <span className="absolute -inset-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] blur-2xl opacity-20" />
                                            <span className="relative whitespace-nowrap bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
                                                {MAIN_TITLES[titleIndex][1]}
                                            </span>
                                        </span>
                                    </span>
                                </h1>
                                <style>{`@keyframes titleIn { from { opacity: 0; transform: translateY(12px); } }`}</style>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(Home);
