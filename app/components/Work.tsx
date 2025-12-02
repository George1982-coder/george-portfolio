"use client";

import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
  testimonial?: string;
  client?: string;
}

export default function Work() {
  const { t } = useLanguage();

  // Sample projects - you can replace these with your actual projects
  const projects: Project[] = [
    {
      id: "1",
      title: t("work.carpentry.title"),
      description: t("work.carpentry.description"),
      technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
      image: "/george.jpg",
      link: "https://carpentry-shop-eosin.vercel.app/",
      testimonial: t("work.carpentry.testimonial"),
      client: t("work.carpentry.client"),
    },
    {
      id: "2",
      title: t("work.carpro.title"),
      description: t("work.carpro.description"),
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      image: "/car.webp",
      link: "https://cars-geo.com/",
    },
    {
      id: "3",
      title: t("work.project2.title"),
      description: t("work.project2.description"),
      technologies: ["React", "Next.js", "Node.js", "MongoDB"],
      image: "/project2.jpg",
      link: "#",
    },
    {
      id: "4",
      title: t("work.project3.title"),
      description: t("work.project3.description"),
      technologies: ["React", "Next.js", "Firebase", "Stripe"],
      image: "/project3.jpg",
      link: "#",
    },
    {
      id: "5",
      title: t("work.project4.title"),
      description: t("work.project4.description"),
      technologies: ["React", "Next.js", "GraphQL", "Apollo"],
      image: "/project4.jpg",
      link: "#",
    },
  ];

  return (
    <section
      id="work"
      className="min-h-screen bg-[#0a1a1a] relative overflow-hidden py-12 sm:py-16 md:py-20"
    >
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a1a] via-[#0a1a1a] to-emerald-900/20" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-emerald-400/10 via-transparent to-transparent" />

      {/* Main container */}
      <div className="relative mx-auto max-w-[1400px] p-2 sm:p-4">
        <div className="bg-[#0d2626] rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-24">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4 px-4">
                {t("work.title")}
              </h2>
              <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-6 px-4">
                {t("work.subtitle")}
              </p>
              <div className="w-24 h-1 bg-emerald-400 mx-auto rounded-full"></div>
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-[#1a3a3a] rounded-2xl overflow-hidden hover:bg-[#234848] transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/20"
                >
                  {/* Project Image */}
                  <div className="relative h-48 sm:h-56 md:h-64 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 overflow-hidden">
                    {project.image &&
                    project.image !== "/project2.jpg" &&
                    project.image !== "/project3.jpg" &&
                    project.image !== "/project4.jpg" ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a3a] via-transparent to-transparent"></div>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <svg
                              className="w-10 h-10 text-emerald-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                              />
                            </svg>
                          </div>
                          <p className="text-emerald-400 text-sm font-medium">
                            {project.technologies[0]} +{" "}
                            {project.technologies[1]}
                          </p>
                        </div>
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-colors duration-300"></div>
                  </div>

                  {/* Project Content */}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 sm:mb-3 group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 sm:px-3 py-1 bg-[#0d2626] text-emerald-400 text-xs font-medium rounded-full border border-emerald-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Client Testimonial */}
                    {project.testimonial && project.client && (
                      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-[#0d2626] rounded-lg sm:rounded-xl border border-emerald-500/20">
                        <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-2">
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M9.553 5.105C9.833 4.173 10.74 3.5 11.71 3.5h.58c1.277 0 2.16 1.264 1.742 2.458L12.5 10h3.79c1.258 0 2.157 1.225 1.764 2.398l-1.5 4.5C16.191 17.85 15.285 18.5 14.29 18.5h-.58c-1.277 0-2.16-1.264-1.742-2.458L11.5 14H7.71c-1.258 0-2.157-1.225-1.764-2.398l1.5-4.5Z" />
                          </svg>
                          {t("work.clientHighlight")}
                        </div>
                        <p className="text-gray-300 text-sm italic leading-relaxed">
                          “{project.testimonial}”
                        </p>
                        <div className="text-sm text-gray-400 mt-3">
                          {project.client}
                        </div>
                      </div>
                    )}

                    {/* View Project Button */}
                    <a
                      href={project.link || "#"}
                      target={project.link ? "_blank" : "_self"}
                      rel={project.link ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium text-sm transition-colors group-hover:gap-3 min-h-[44px]"
                    >
                      {t("work.viewProject")}
                      <svg
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
