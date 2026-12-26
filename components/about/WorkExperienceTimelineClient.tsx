"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDateRange } from "@/lib/dates";
import { SanityWorkExperience } from "@/lib/types";
import { OrganisationLogo } from "./OrganisationLogo";
import { PlainTextDescription } from "./PlainTextDescription";

interface WorkExperienceTimelineClientProps {
  experiences: SanityWorkExperience[];
  heading: string;
  intro?: string;
}

export function WorkExperienceTimelineClient({ experiences, heading, intro }: WorkExperienceTimelineClientProps) {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <BriefcaseBusiness className="w-8 h-8 text-primary" />
            {heading}
          </h2>
          {intro && <p className="text-textMuted max-w-2xl">{intro}</p>}
        </div>

        <div className="relative border-l border-border ml-4 md:ml-6 space-y-12 pb-4">
          {experiences.map((job, index) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-10"
            >
              <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-1.5 ring-4 ring-background" />

              <div className="flex gap-4 items-start">
                <OrganisationLogo name={job.company} logoUrl={job.logoUrl} alt={job.logo?.alt} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2 text-sm text-textMuted font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />{" "}
                      {formatDateRange(job.startDate, job.endDate, job.isCurrent)}
                    </span>
                    {job.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {job.location}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-textPrimary mb-1">{job.role}</h3>
                  <p className="text-lg text-primary font-medium mb-3">
                    {job.websiteUrl ? (
                      <a href={job.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </p>

                  {job.description && <PlainTextDescription text={job.description} />}

                  {job.techUsed && job.techUsed.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {job.techUsed.map((tech) => (
                        <Badge key={tech} variant="outline" className="py-1 px-3">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
