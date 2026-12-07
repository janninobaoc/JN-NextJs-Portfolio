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
import { projects, certificates, techStacks } from "@/lib/data";
import AOS from "aos";
import "aos/dist/aos.css";
import { Code, Award, Boxes, Workflow, Zap, Megaphone, ExternalLink, type LucideIcon } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import ThemedGradient from "./ThemedGradient";

// type AutomationCategory = {
//     title: string;
//     description: string;
//     badges: string[];
//     icon: LucideIcon;
// };

// type AutomationProject = {
//     title: string;
//     description: string;
//     category: string;
//     badges: string[];
//     icon: LucideIcon;
// };

// const automationCategories: AutomationCategory[] = [
//     {
//         title: "GoHighLevel (GHL)",
//         description: "CRM, funnels, pipelines, and business automation.",
//         badges: ["CRM", "Funnels", "Pipelines"],
//         icon: Workflow,
//     },
//     {
//         title: "n8n Automation",
//         description: "Workflow automation and app integrations.",
//         badges: ["Workflows", "Integrations", "Automation"],
//         icon: Zap,
//     },
//     {
//         title: "Affiliate Marketing",
//         description: "Product promotion, content, and automation.",
//         badges: ["Content", "Promotion", "Automation"],
//         icon: Megaphone,
//     },
// ];

// const automationProjects: AutomationProject[] = [
//     {
//         title: "GHL CRM & Funnel Setup",
//         description: "Sample concept: outline a CRM workspace, sales pipeline, and funnel structure. Replace this copy with details of your actual setup.",
//         category: "Sample / learning project",
//         badges: ["GoHighLevel", "CRM", "Funnels"],
//         icon: Workflow,
//     },
//     {
//         title: "n8n – Lead Processing Automation",
//         description: "Sample concept: map a lead-processing workflow and its app connections. Replace this copy with your actual workflow and integrations.",
//         category: "Sample / learning project",
//         badges: ["n8n", "Workflow", "Integrations"],
//         icon: Zap,
//     },
//     {
//         title: "Affiliate Marketing Content Setup",
//         description: "Sample concept: outline product promotion content and supporting automation. Replace this copy with your real channels, tools, and examples.",
//         category: "Sample / learning project",
//         badges: ["Affiliate Marketing", "Content", "Automation"],
//         icon: Megaphone,
//     },
// ];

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
    // const { resolvedTheme } = useNextTheme();
    // const isDark = resolvedTheme === "dark";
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
        <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] overflow-x-hidden" id="Portfolio">
            {/* Header */}
            <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
                    Portfolio Showcase
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
                    <ThemedGradient>
                        Explore the projects, certifications, and technologies that define my professional growth.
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
                            minHeight: "70px",
                            "& .MuiTab-root": {
                                fontSize: { xs: "0.9rem", md: "1rem" },
                                fontWeight: "600",
                                color: "#94a3b8",
                                textTransform: "none",
                                padding: "20px 0",
                                margin: "8px",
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
                            "& .MuiTabs-flexContainer": { gap: "8px" },
                        }}
                    >
                        <Tab icon={<Code className="mb-2 w-5 h-5" />} label="Projects" {...a11yProps(0)} />
                        <Tab icon={<Award className="mb-2 w-5 h-5" />} label="Certificates" {...a11yProps(1)} />
                        <Tab icon={<Boxes className="mb-2 w-5 h-5" />} label="Tech Stack" {...a11yProps(2)} />
                        {/* <Tab icon={<Workflow className="mb-2 w-5 h-5" />} label="Automation & Marketing" wrapped {...a11yProps(3)} /> */}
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
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {displayedProjects.map((project, index) => (
                                <div key={project.id || index} data-aos="fade-up" data-aos-duration="1000">
                                    <CardProject {...project} />
                                </div>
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

                    {/* Automation & Marketing */}
                    {/* <TabPanel value={value} index={3} dir={muiTheme.direction}>
                        <div className="space-y-10 pb-[5%]">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {automationCategories.map((category, index) => {
                                    const Icon = category.icon;

                                    return (
                                        <article
                                            key={category.title}
                                            data-aos="fade-up"
                                            data-aos-duration="1000"
                                            data-aos-delay={index * 100}
                                            className={`group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10 ${isDark
                                                ? "bg-[#111127]/70 border-white/10 hover:border-purple-400/40"
                                                : "bg-white/70 border-black/10 hover:border-purple-300"
                                                }`}
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] text-white shadow-lg shadow-purple-500/20">
                                                    <Icon className="h-6 w-6" aria-hidden="true" />
                                                </div>
                                                <div>
                                                    <h3 className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>
                                                        {category.title}
                                                    </h3>
                                                    <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                                        {category.description}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="mt-5 flex flex-wrap gap-2">
                                                {category.badges.map((badge) => (
                                                    <span
                                                        key={badge}
                                                        className={`rounded-full border px-3 py-1 text-xs font-medium ${isDark
                                                            ? "border-purple-400/30 bg-purple-500/10 text-purple-200"
                                                            : "border-purple-300 bg-purple-50 text-purple-700"
                                                            }`}
                                                    >
                                                        {badge}
                                                    </span>
                                                ))}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>

                            <section aria-labelledby="automation-projects-heading">
                                <h3
                                    id="automation-projects-heading"
                                    className={`mb-5 text-xl font-semibold md:text-2xl ${isDark ? "text-white" : "text-gray-900"}`}
                                >
                                    Featured Work &amp; Learning Projects
                                </h3>
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                                    {automationProjects.map((project, index) => {
                                        const Icon = project.icon;

                                        return (
                                            <article
                                                key={project.title}
                                                data-aos="fade-up"
                                                data-aos-duration="1000"
                                                data-aos-delay={index * 100}
                                                className={`group overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10 ${isDark
                                                    ? "bg-[#111127]/70 border-white/10 hover:border-purple-400/40"
                                                    : "bg-white/70 border-black/10 hover:border-purple-300"
                                                    }`}
                                            >
                                                <div className={`relative flex aspect-video items-center justify-center overflow-hidden border-b ${isDark
                                                    ? "border-white/10 bg-gradient-to-br from-[#111127] via-indigo-950/80 to-[#24134b]"
                                                    : "border-black/10 bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100"
                                                    }`}>
                                                    <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-purple-500/20 blur-3xl transition-opacity duration-300 group-hover:opacity-80" />
                                                    <Icon className={`relative h-14 w-14 ${isDark ? "text-purple-200" : "text-purple-600"}`} aria-hidden="true" />
                                                    <span className={`absolute bottom-3 left-4 text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                                        Sample visual preview
                                                    </span>
                                                </div>

                                                <div className="p-5">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div>
                                                            <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${isDark
                                                                ? "border-purple-400/30 bg-purple-500/10 text-purple-200"
                                                                : "border-purple-300 bg-purple-50 text-purple-700"
                                                                }`}>
                                                                {project.category}
                                                            </span>
                                                            <h4 className={`mt-3 text-lg font-semibold leading-snug ${isDark ? "text-white" : "text-gray-900"}`}>
                                                                {project.title}
                                                            </h4>
                                                        </div>
                                                        <ExternalLink
                                                            className={`mt-1 h-4 w-4 shrink-0 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                                                            role="img"
                                                            aria-label="External link not provided for this sample"
                                                        />
                                                    </div>
                                                    <p className={`mt-3 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                                                        {project.description}
                                                    </p>
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {project.badges.map((badge) => (
                                                            <span
                                                                key={badge}
                                                                className={`rounded-full border px-3 py-1 text-xs font-medium ${isDark
                                                                    ? "border-purple-400/30 bg-purple-500/10 text-purple-200"
                                                                    : "border-purple-300 bg-purple-50 text-purple-700"
                                                                    }`}
                                                            >
                                                                {badge}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            </section>
                        </div>
                    </TabPanel> */}
                </div>
            </Box>
        </div>
    );
}
