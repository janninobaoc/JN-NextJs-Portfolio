"use client";

import { useEffect, memo, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { FileText, Code, Award, Globe, LucideIcon, ArrowUpRight, Sparkles, Grip, Plug, Bot, ClipboardCheck } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import ThemedGradient from "./ThemedGradient";
import { useTheme } from "next-themes";
import { projects, certificates, automation_projects } from "@/lib/data";
import AboutBgHeading from "./AboutBgHeading"
import Experience from "./Experience";

interface StatCardProps {
  icon: LucideIcon;
  color: string;
  value: number | string;
  label: string;
  description: string;
  animation?: string;
}

const StatCard = memo(({ value, label, animation }: StatCardProps) => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div
      data-aos={animation}
      data-aos-duration={1300}
      className={`py-3 text-center sm:py-0 sm:px-6 sm:text-left sm:first:pl-0 ${isDark ? "border-white/10" : "border-black/10"
        } border-t first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0`}
    >
      <p className="text-3xl md:text-4xl font-black leading-none bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
        {value}
      </p>
      <p
        className={`mt-2 text-xs font-bold uppercase tracking-widest ${isDark ? "text-gray-500" : "text-gray-600"
          }`}
      >
        {label}
      </p>
    </div>
  );
});

const SERVICES = [
  { icon: Code, title: "Web Dev", text: "Responsive web applications with PHP, Laravel, JavaScript and Next.js." },
  { icon: Plug, title: "API & Database", text: "REST API integration, backend development and database management." },
  { icon: Bot, title: "AI Automation", text: "Automated workflows with Zapier, n8n, GHL and AI-powered tools." },
  { icon: ClipboardCheck, title: "QA Testing", text: "Functional testing, automation QA and defect tracking." },
];


const AboutPage = () => {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const totalProjects = projects.length;
  const totalCertificates = certificates.length;
  const totalAutomationProjects = automation_projects.length;

  const startDate = new Date(2024, 1, 12);
  const today = new Date();

  const totalMonths =
    (today.getFullYear() - startDate.getFullYear()) * 12 +
    (today.getMonth() - startDate.getMonth()) -
    (today.getDate() < startDate.getDate() ? 1 : 0);

  const YearExperience = (Math.max(0, totalMonths) / 12).toFixed(1);

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const TYPING_SPEED = 100;
  const ERASING_SPEED = 50;
  const PAUSE_DURATION = 2000;
  const WORDS = ["Software Developer", "CCT Graduate Major in Soft Dev", "Tech Enthusiast", "Lifelong Learner", "Learning AI Automation"];

  const statsData = useMemo(() => [
    { icon: Code, color: "from-[#6366f1] to-[#a855f7]", value: totalProjects, label: "Total Projects", description: "Innovative web solutions crafted", animation: "fade-right" },
    { icon: Award, color: "from-[#a855f7] to-[#6366f1]", value: totalCertificates, label: "Certificates", description: "Professional skills validated", animation: "fade-up" },
    { icon: Globe, color: "from-[#6366f1] to-[#a855f7]", value: YearExperience, label: "Years of Experience", description: "Continuous learning journey", animation: "fade-left" },
    { icon: Bot, color: "from-[#6366f1] to-[#a855f7]", value: totalAutomationProjects, label: "Total Automation Projects", description: "Building AI-powered workflows and automations", animation: "fade-left" },
  ], [totalProjects, totalCertificates, YearExperience, automation_projects]);

  const handleTyping = useCallback(() => {
    if (isTyping) {
      if (charIndex < WORDS[wordIndex].length) {
        setText((prev) => prev + WORDS[wordIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        setTimeout(() => setIsTyping(false), PAUSE_DURATION);
      }
    } else {
      if (charIndex > 0) {
        setText((prev) => prev.slice(0, -1));
        setCharIndex((prev) => prev - 1);
      } else {
        setWordIndex((prev) => (prev + 1) % WORDS.length);
        setIsTyping(true);
      }
    }
  }, [charIndex, isTyping, wordIndex]);


  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  useEffect(() => {
    const timeout = setTimeout(handleTyping, isTyping ? TYPING_SPEED : ERASING_SPEED);
    return () => clearTimeout(timeout);
  }, [handleTyping, isTyping]);

  return (
    <div className="relative h-auto pb-[10%] text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%]" id="About">
      <AboutBgHeading />
      <div className="container mx-auto relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-[45fr_55fr] xl:grid-cols-[40fr_60fr] gap-10 lg:gap-12 items-center">
          <div
            className="hidden lg:block relative w-full lg:self-stretch"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <img
              src="/img/profiles/about-profile.png"
              alt="Jan Niño Baoc"
              className="w-full opacity-90 lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-top [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
            />
          </div>
          <div className="space-y-6 text-center lg:text-left">
            <div
              data-aos="fade-right"
              className="flex flex-row items-start justify-center lg:justify-start gap-6   sm:gap-10"
            >
              <h2 className="shrink-0 text-left font-black uppercase leading-[1.02] text-[clamp(30px,9vw,60px)] lg:text-[clamp(34px,4.4vw,60px)] tracking-[-1.5px]">
                <span className="block pr-[0.15em] text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                  About
                </span>
                <span className="block mt-1 sm:mt-2 pr-[0.15em]">
                  <ThemedGradient>Me.</ThemedGradient>
                </span>
              </h2>

              {/* Typing text on the right */}
              <div className="flex min-w-0 flex-1 sm:flex-none flex-col items-start pt-1 sm:pt-3 text-left" data-aos="fade-up" data-aos-delay="200">
                <div className="min-h-10 sm:min-h-8">
                  <span className={`text-xs sm:text-base font-semibold ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    {text}
                  </span>
                  <span className="ml-1 inline-block h-4 sm:h-5 w-[3px] align-middle bg-gradient-to-t from-[#6366f1] to-[#a855f7] animate-blink"></span>
                </div>
                <span className="block h-0.5 w-10 bg-gradient-to-r from-[#6366f1] to-[#a855f7] shadow-[0_0_10px_#a855f7]" />
              </div>
            </div>
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mx-auto lg:mx-0 max-w-full sm:max-w-lg xl:max-w-2xl text-sm sm:text-base text-gray-400 font-light leading-[1.8] tracking-normal">
              <ThemedGradient>
                Software Developer with almost 3 years of experience in full-stack and frontend web development,
                building and maintaining responsive web applications. Experienced in backend development,
                REST API integration, database management, and Automation Quality Assurance, including functional testing and defect tracking.
                Skilled in solving technical challenges, improving application functionality,
                and exploring AI tools and workflow automation to streamline processes.
              </ThemedGradient>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-4">
              {SERVICES.map(({ icon: Icon, title, text }, i) => (
                <div
                  key={title}
                  data-aos="fade-up"
                >
                  <div
                    className={`h-full rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#a855f7]/70 hover:shadow-[0_0_24px_rgba(168,85,247,0.35)] ${isDark ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-white/70"
                      }`}
                  >
                    <Icon className="h-6 w-6 text-[#a855f7]" />
                    <h3 className={`mt-4 text-[11px] xl:text-xs font-black uppercase leading-snug tracking-normal xl:tracking-wide break-words ${isDark ? "text-white" : "text-gray-900"}`}>
                      {title}
                    </h3>
                    <p className={`mt-3 text-[12px] leading-relaxed tracking-tight [word-spacing:-0.1em] ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote Section */}
            <div className="relative flex items-center justify-between gap-3 sm:gap-4 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#a855f7]/5 border border-[#6366f1]/30 rounded-xl sm:rounded-2xl p-3 sm:p-4 my-4 sm:my-6 backdrop-blur-md shadow-2xl overflow-hidden">
              <div className="absolute top-2 right-4 w-16 h-16 bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-2 w-12 h-12 bg-gradient-to-r from-[#a855f7]/20 to-[#6366f1]/20 rounded-full blur-lg"></div>

              <blockquote
                className={`relative z-10 flex-1 min-w-0 pl-1 sm:pl-6 text-left italic font-normal text-xs sm:text-sm md:text-base leading-relaxed ${isDark ? "text-gray-300" : "text-gray-700"
                  }`}
              >
                "AI as a tool for professionals, not a substitute."
              </blockquote>

              <Grip className="relative z-10 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#a855f7]" />
            </div>
            <div
              className={`grid grid-cols-1 sm:grid-cols-4  border-y py-6 ${isDark ? "border-white/10" : "border-black/10"
                }`}
            >
              {statsData.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
        <Experience />
      </div>
    </div>
  );
};

export default memo(AboutPage);
