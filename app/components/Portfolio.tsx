"use client";

import { useEffect, useState, useCallback, useRef, useMemo, ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import PropTypes from "prop-types";
// import SwipeableViews from "react-swipeable-views-react-18-fix";
import { useTheme as useNextTheme } from "next-themes";
import { useTheme as useMuiTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";
import Automation from "../components/Automation";
import { projects, certificates, techStacks, categories, automation_projects } from "@/lib/data";
import AOS from "aos";
import "aos/dist/aos.css";
import { Code, Award, Boxes, Workflow, Zap, Megaphone, ExternalLink, type LucideIcon, Webhook } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import ThemedGradient from "./ThemedGradient";

type AutomationCategory = {
    title: string;
    description: string;
    badges: string[];
    icon: LucideIcon;
};

type AutomationProject = {
    title: string;
    description: string;
    category: string;
    badges: string[];
    icon: LucideIcon;
};

const automationCategories: AutomationCategory[] = [
    {
        title: "GoHighLevel (GHL)",
        description: "CRM, funnels, pipelines, and business automation.",
        badges: ["CRM", "Funnels", "Pipelines"],
        icon: Workflow,
    },
    {
        title: "n8n Automation",
        description: "Workflow automation and app integrations.",
        badges: ["Workflows", "Integrations", "Automation"],
        icon: Zap,
    },
    {
        title: "Zapier Automation",
        description: "App integrations, triggers, and automated workflows.",
        badges: ["Zapier", "Integration", "Automation"],
        icon: Webhook,
    },
];

const automationProjects: AutomationProject[] = [
    {
        title: "GHL CRM & Funnel Setup",
        description: "Sample concept: outline a CRM workspace, sales pipeline, and funnel structure. Replace this copy with details of your actual setup.",
        category: "Sample / learning project",
        badges: ["GoHighLevel", "CRM", "Funnels"],
        icon: Workflow,
    },
    {
        title: "n8n – Lead Processing Automation",
        description: "Sample concept: map a lead-processing workflow and its app connections. Replace this copy with your actual workflow and integrations.",
        category: "Sample / learning project",
        badges: ["n8n", "Workflow", "Integrations"],
        icon: Zap,
    },
    {
        title: "Zapier Lead Capture Workflow",
        description: "Sample concept: a new form submission triggers a Zap that saves the lead to a spreadsheet, sends a follow-up email and notifies the team. Replace this copy with your real apps, triggers, and results.",
        category: "Sample / learning project",
        badges: ["Zapier", "Lead Capture", "Automation"],
        icon: Webhook,
    },
];

type ToggleButtonProps = {
    onClick: () => void;
    isShowingMore: boolean;
};

interface TabPanelProps {
    children?: ReactNode;
    index: number;
    value: number;
    [key: string]: any; // allows passing extra props like {...other}
}


// :white_check_mark: Reusable toggle button
const ToggleButton = ({ onClick, isShowingMore }: ToggleButtonProps) => {
    const { resolvedTheme } = useNextTheme();
    const isDark = resolvedTheme === "dark";
    const textColor = isDark ? 'text-gray-300 hover:text-white' : 'text-gray-800 hover:text-black';
    const bgColor = isDark ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20' : 'bg-black/5 hover:bg-black/10 border-black/10 hover:border-black/20';
    const underlineColor = isDark ? 'bg-purple-500/50' : 'bg-purple-400/50';
    const arrowStroke = isDark ? 'stroke-current text-gray-300' : 'stroke-current text-gray-800';

    return (
        <button
            onClick={onClick}
            className={`
        px-3 py-1.5 
        ${textColor} 
        text-sm font-medium 
        transition-all duration-300 ease-in-out
        flex items-center gap-2
        ${bgColor}
        rounded-md
        backdrop-blur-sm
        group
        relative
        overflow-hidden
      `}
        >
            <span className="relative z-10 flex items-center gap-2">
                {isShowingMore ? 'See Less' : 'See More'}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`
            transition-transform duration-300 ${arrowStroke} 
            ${isShowingMore ? 'group-hover:-translate-y-0.5' : 'group-hover:translate-y-0.5'}
          `}
                >
                    <polyline points={isShowingMore ? '18 15 12 9 6 15' : '6 9 12 15 18 9'}></polyline>
                </svg>
            </span>
            <span className={`absolute bottom-0 left-0 w-0 h-0.5 ${underlineColor} transition-all duration-300 group-hover:w-full`}></span>
        </button>
    );
};

function TabPanel({ children, value, index, ...other }: TabPanelProps) {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`full-width-tabpanel-${index}`}
            aria-labelledby={`full-width-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: { xs: 1, sm: 3 } }}>
                    <Typography component="div">{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index: number) {
    return {
        id: `full-width-tab-${index}`,
        "aria-controls": `full-width-tabpanel-${index}`,
    };
}

export default function FullWidthTabs() {
    const muiTheme = useMuiTheme();
    const { resolvedTheme } = useNextTheme();
    const isDark = resolvedTheme === "dark";
    const heading = isDark ? "text-white" : "text-gray-900";
    const muted = isDark ? "text-gray-400" : "text-gray-600";
    const [value, setValue] = useState(0);
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [showAllCertificates, setShowAllCertificates] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const searchParams = useSearchParams();
    const portfolioRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scrollToProjectsHandler = () => {
            if (portfolioRef.current) {
                portfolioRef.current.scrollIntoView({ behavior: "smooth" });
                setValue(0);
            }
        };

        window.addEventListener("scrollToProjects", scrollToProjectsHandler);

        return () => {
            window.removeEventListener("scrollToProjects", scrollToProjectsHandler);
        };
    }, []);

    useEffect(() => {
        if (typeof window !== "undefined") {
            setIsMobile(window.innerWidth < 768);
        }
    }, []);

    const initialItems = isMobile ? 4 : 6;

    useEffect(() => {
        AOS.init({ once: false });
    }, []);


    const handleChange = (event: React.SyntheticEvent, newValue: number) => setValue(newValue);

    const toggleShowMore = useCallback((type: "projects" | "certificates") => {
        if (type === "projects") {
            setShowAllProjects((prev) => !prev);
        } else {
            setShowAllCertificates((prev) => !prev);
        }
    }, []);

    const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);
    const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);
    return (
        <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] overflow-x-clip" id="Portfolio">
            {/* Header */}
            <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="font-black uppercase leading-[1.1] tracking-[-1.5px] text-[clamp(24px,4.4vw,60px)]">
                    <span className="pr-[0.05em] text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                        Portfolio
                    </span>{" "}
                    <span className="pr-[0.05em]">
                        <ThemedGradient>Showcase.</ThemedGradient>
                    </span>
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
                    <ThemedGradient>
                        Explore the projects, certifications, technologies, and AI automation worflows that define my professional growth.
                    </ThemedGradient>
                </p>
            </div>

            <Box sx={{ width: "100%" }}>
                <AppBar
                    position="static"
                    elevation={0}
                    sx={(theme) => ({
                        bgcolor: "transparent",
                        border:
                            theme.palette.mode === "dark"
                                ? "1px solid rgba(255,255,255,0.1)"
                                : "1px solid rgba(0,0,0,0.08)",
                        borderRadius: "20px",
                        position: "relative",
                        overflow: "hidden",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            inset: 0,
                            background:
                                theme.palette.mode === "dark"
                                    ? "linear-gradient(180deg, rgba(139,92,246,0.03), rgba(59,130,246,0.03))"
                                    : "linear-gradient(180deg, rgba(99,102,241,0.06), rgba(59,130,246,0.04))",
                            backdropFilter: "blur(10px)",
                            zIndex: 0,
                        },
                    })}
                    className="md:px-4"
                >
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        textColor="secondary"
                        indicatorColor="secondary"
                        variant="fullWidth"
                        sx={{
                            minHeight: { xs: "60px", sm: "70px" },
                            "& .MuiTab-root": {
                                minWidth: 0,
                                fontSize: { xs: "0.65rem", sm: "0.85rem", md: "1rem" },
                                fontWeight: "600",
                                lineHeight: 1.2,
                                color: "#94a3b8",
                                textTransform: "none",
                                whiteSpace: "normal",
                                padding: { xs: "10px 2px", sm: "20px 4px" },
                                margin: { xs: "4px 0", sm: "8px 0" },
                                borderRadius: "12px",
                                transition: "all 0.4s",
                                "&:hover": {
                                    color: "#fff",
                                    backgroundColor: "rgba(139,92,246,0.1)",
                                    transform: "translateY(-2px)",
                                },
                                "&.Mui-selected": {
                                    color: "#fff",
                                    background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))",
                                },
                            },
                            "& .MuiTabs-indicator": { height: 0 },
                            "& .MuiTabs-flexContainer": {
                                gap: { xs: "4px", sm: "8px" },
                                px: { xs: "4px", sm: "8px" },
                            },
                        }}
                    >
                        <Tab icon={<Code className="mb-2 w-5 h-5" />} label="Projects" {...a11yProps(0)} />
                        <Tab icon={<Award className="mb-2 w-5 h-5" />} label="Certificates" {...a11yProps(1)} />
                        <Tab icon={<Boxes className="mb-2 w-5 h-5" />} label="Tech Stack" {...a11yProps(2)} />
                        <Tab icon={<Workflow className="mb-2 w-5 h-5" />} label="AI Automation" wrapped {...a11yProps(3)} />
                    </Tabs>
                </AppBar>

                <div
                // axis={muiTheme.direction === "rtl" ? "x-reverse" : "x"}
                // index={value}
                // onChangeIndex={setValue}
                // style={{ height: "fit-content", overflow: "hidden" }}
                >
                    {/* Projects */}
                    <TabPanel value={value} index={0} dir={muiTheme.direction}>
                        <div className="flex flex-col gap-10">
                            {displayedProjects.map((project, index) => (
                                <CardProject key={project.id || index} {...project} index={index} />
                            ))}
                        </div>
                        {projects.length > initialItems && (
                            <div className="mt-6 flex justify-start">
                                <ToggleButton onClick={() => toggleShowMore("projects")} isShowingMore={showAllProjects} />
                            </div>
                        )}
                    </TabPanel>

                    {/* Certificates */}
                    <TabPanel value={value} index={1} dir={muiTheme.direction}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {displayedCertificates.map((cert, index) => (
                                <div key={cert.id || index} data-aos="fade-up" data-aos-duration="1000">
                                    <Certificate img={cert.img} />
                                </div>
                            ))}
                        </div>
                        {certificates.length > initialItems && (
                            <div className="mt-6 flex justify-start">
                                <ToggleButton onClick={() => toggleShowMore("certificates")} isShowingMore={showAllCertificates} />
                            </div>
                        )}
                    </TabPanel>

                    {/* Tech Stack */}
                    <TabPanel value={value} index={2} dir={muiTheme.direction}>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 pb-[5%]">
                            {techStacks.map((stack, index) => (
                                <div key={index} data-aos="fade-up" data-aos-duration="1000">
                                    <TechStackIcon TechStackIcon={stack.icon} Language={stack.language} />
                                </div>
                            ))}
                        </div>
                    </TabPanel>

                    {/* AI Automation */}
                    <TabPanel value={value} index={3} dir={muiTheme.direction}>
                        <div className="space-y-10 pb-[5%]">

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                                {categories.map(({ title, description, badges, icon: Icon }, index) => (
                                    <article
                                        key={title}
                                        data-aos="fade-up"
                                        data-aos-delay={index * 100}
                                        className={`h-full rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 ${isDark
                                                ? "bg-[#111127]/70 border-white/10"
                                                : "bg-white/70 border-black/10"
                                            }`}
                                    >
                                        <div className="flex items-start gap-3 sm:gap-4">
                                            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] text-white">
                                                <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h3 className={`text-base sm:text-lg font-semibold ${heading}`}>
                                                    {title}
                                                </h3>

                                                <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${muted}`}>
                                                    {description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
                                            {badges.map((badge) => (
                                                <span
                                                    key={badge}
                                                    className="rounded-full bg-[#a855f7]/15 px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-medium text-[#a855f7]"
                                                >
                                                    {badge}
                                                </span>
                                            ))}
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <section aria-labelledby="automation-projects-heading">
                                <h3 id="automation-projects-heading" className={`mb-5 text-xl font-semibold md:text-2xl ${heading}`}>
                                    Featured Work &amp; Learning Projects
                                </h3>
                                <div className="flex flex-col gap-10">
                                    {automation_projects.map((project, index) => (
                                        <Automation key={project.title} {...project} index={index} isDark={isDark} />
                                    ))}
                                </div>
                            </section>
                        </div>
                    </TabPanel>
                </div>
            </Box>
        </div>
    );
}
