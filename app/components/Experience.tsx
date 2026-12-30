import { GraduationCap, BriefcaseBusiness, MapPin, CalendarDays, Building2 } from "lucide-react";
import { useTheme } from "next-themes";
import { educationHistory, workExperiences } from "@/lib/data";
import ThemedGradient from "./ThemedGradient";

const Experience = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const cardStyle = isDark
    ? "bg-[#111127]/70 border-white/10"
    : "bg-white/80 border-gray-200";

  const headingStyle = isDark ? "text-white" : "text-gray-900";
  const mutedStyle = isDark ? "text-gray-400" : "text-gray-600";

  return (
    <div className="mt-20">
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-14 md:mb-20" data-aos="fade-up">

          <h2 className="mb-5 font-black uppercase leading-[1.1] tracking-[-1.5px] text-[clamp(24px,4.4vw,60px)]">
            <span className="pr-[0.05em] text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
              Education &
            </span>{" "}
            <span className="pr-[0.05em]">
              <ThemedGradient>Experience.</ThemedGradient>
            </span>
          </h2>

          <p className={`max-w-2xl mx-auto text-sm md:text-base leading-relaxed ${mutedStyle}`}>
            My academic background and professional journey,
            highlighting the experiences and skills that have
            shaped my career as a developer.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-7 lg:gap-8">

          {/* EXPERIENCE COLUMN */}
          <div
            className={`relative rounded-3xl border backdrop-blur-xl p-6 md:p-8 ${cardStyle}`}
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            {/* Column header */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                <BriefcaseBusiness className="w-7 h-7 text-blue-400" />
              </div>

              <div>
                <h3 className={`text-xl md:text-2xl font-bold ${headingStyle}`}>
                  Experience
                </h3>
                <p className={`text-sm ${mutedStyle}`}>
                  Professional journey
                </p>
              </div>
            </div>

            {/* Experience timeline */}
            <div className="relative space-y-10">
              {workExperiences.map((experience, index) => (
                <div key={experience.id} className="relative pl-8">

                  {/* Timeline line */}
                  {index !== workExperiences.length - 1 && (
                    <div className="absolute left-[7px] top-5 bottom-[-40px] w-[2px] bg-gradient-to-b from-blue-500/70 to-purple-500/10" />
                  )}

                  {/* Timeline marker */}
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-blue-500 border-[3px] border-[#17152f] shadow-[0_0_12px_rgba(59,130,246,0.7)]" />

                  <div className="group">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-full">
                        <CalendarDays className="w-3 h-3" />
                        {experience.startDate} – {experience.endDate ?? "Present"}
                      </span>

                      {experience.employmentType && (
                        <span className="text-xs text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-full">
                          {experience.employmentType}
                        </span>
                      )}
                    </div>

                    <h4 className={`text-lg font-semibold mb-2 group-hover:text-blue-400 transition-colors ${headingStyle}`}>
                      {experience.position}
                    </h4>

                    <div className="flex items-center gap-2 text-sm text-blue-400 mb-2">
                      <Building2 className="w-4 h-4 flex-shrink-0" />
                      <span>{experience.company}</span>
                    </div>

                    <div className={`flex items-center gap-2 text-xs mb-4 ${mutedStyle}`}>
                      <MapPin className="w-3.5 h-3.5" />
                      {experience.location}
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2 mb-5">
                      {experience.responsibilities.map((responsibility, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2 text-sm leading-relaxed ${mutedStyle}`}
                        >
                          <span className="w-1.5 h-1.5 mt-2 rounded-full bg-purple-400 flex-shrink-0" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    {/* <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((technology, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 text-xs font-medium rounded-lg text-purple-300 bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40 transition-all"
                        >
                          {technology}
                        </span>
                      ))}
                    </div> */}
                  </div>
                </div>
              ))}

              {workExperiences.length === 0 && (
                <p className={`text-sm ${mutedStyle}`}>
                  Work experience details will be added soon.
                </p>
              )}
            </div>
          </div>


          {/* EDUCATION COLUMN */}
          <div
            className={`relative rounded-3xl border backdrop-blur-xl p-6 md:p-8 ${cardStyle}`}
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            {/* Column header */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-purple-500/30">
                <GraduationCap className="w-7 h-7 text-purple-400" />
              </div>

              <div>
                <h3 className={`text-xl md:text-2xl font-bold ${headingStyle}`}>
                  Education
                </h3>
                <p className={`text-sm ${mutedStyle}`}>
                  Academic background
                </p>
              </div>
            </div>

            {/* Education timeline */}
            <div className="relative space-y-9">
              {educationHistory.map((education, index) => (
                <div key={education.id} className="relative pl-8">

                  {/* Timeline line */}
                  {index !== educationHistory.length - 1 && (
                    <div className="absolute left-[7px] top-5 bottom-[-36px] w-[2px] bg-gradient-to-b from-purple-500/70 to-indigo-500/10" />
                  )}

                  {/* Timeline marker */}
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-purple-500 border-[3px] border-[#17152f] shadow-[0_0_12px_rgba(168,85,247,0.7)]" />

                  <div className="group">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-full">
                        <CalendarDays className="w-3 h-3" />
                        {education.startDate} – {education.endDate ?? "Present"}
                      </span>
                    </div>

                    <h4 className={`text-lg font-semibold mb-2 group-hover:text-purple-400 transition-colors ${headingStyle}`}>
                      {education.qualification}
                    </h4>

                    <div className="flex items-center gap-2 text-sm text-purple-400 mb-2">
                      <Building2 className="w-4 h-4 flex-shrink-0" />
                      <span>{education.institution}</span>
                    </div>

                    <div className={`flex items-center gap-2 text-xs mb-3 ${mutedStyle}`}>
                      <MapPin className="w-3.5 h-3.5" />
                      {education.location}
                    </div>

                    <p className={`text-sm leading-relaxed ${mutedStyle}`}>
                      {education.description}
                    </p>
                  </div>
                </div>
              ))}

              {educationHistory.length === 0 && (
                <p className={`text-sm ${mutedStyle}`}>
                  Education details will be added soon.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;