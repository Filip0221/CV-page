// src/pages/ProjectDetailPage.tsx
import React, { useState, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { projects } from "../data/projectsData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Navigation } from "../components/Navigation";

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const { t } = useLanguage();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const project = projects.find((p) => p.id === projectId);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    // opcjonalnie: document.documentElement.scrollTop = 0;
  }, [projectId]);
  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Project not found</h1>
          <Link to="/" className="text-purple-400 hover:text-purple-300">
            Go back to homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <Navigation />

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>{t("project.backToProjects")}</span>
            </Link>
          </motion.div>

          {/* Project Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-6xl mb-6">
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${project.color}`}
              >
                {t(project.titleKey)}
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-6">
              {t(project.descriptionKey)}
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {project.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              {project.github && (
                <motion.a
                  href={project.github}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 hover:bg-white/10 transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                  <span>View Code</span>
                </motion.a>
              )}
              {project.demo && project.demo !== "#" && (
                <motion.a
                  href={project.demo}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${project.color} rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Live Demo</span>
                </motion.a>
              )}
            </div>
          </motion.div>

          {/* Main Image (show whole image, not cropped) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <ImageWithFallback
                src={project.image}
                alt={t(project.titleKey)}
                className="w-full h-[500px] object-cover"
                style={{ display: "block" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </motion.div>

          {/* Full Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h2 className="text-3xl mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {t("project.overview")}
                </span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                {t(project.fullDescriptionKey)}
              </p>
            </div>
          </motion.div>

          {/* Features & Tech Stack Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
                <h3 className="text-2xl mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    {t("project.keyFeatures")}
                  </span>
                </h3>
                <ul className="space-y-3">
                  {t(project.featuresKey || "projects.project1.features")
                    .split("|")
                    .map((feature: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <span
                          className={`mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r ${project.color} flex-shrink-0`}
                        />
                        <span className="text-gray-300">{feature.trim()}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full">
                <h3 className="text-2xl mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                    {t("project.techStack")}
                  </span>
                </h3>
                <ul className="space-y-3">
                  {t(project.techStackKey || "projects.project1.techStack")
                    .split("|")
                    .map((tech: string, index: number) => (
                      <li key={index} className="flex items-start gap-3">
                        <span
                          className={`mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r ${project.color} flex-shrink-0`}
                        />
                        <span className="text-gray-300">{tech.trim()}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Image Gallery (show full images, open lightbox on click) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="text-3xl mb-8">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                {t("project.gallery")}
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.images?.map((image, index) => (
                <motion.div
                  key={image + "-" + index}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-center rounded-xl bg-black/5 p-2"
                >
                  <button
                    onClick={() => setLightboxSrc(image)}
                    className="w-full h-full"
                    aria-label={`Open image ${index + 1}`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${t(project.titleKey)} - Image ${index + 1}`}
                      className="w-full h-auto max-h-[420px] object-contain"
                      style={{ display: "block", margin: "0 auto" }}
                    />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Lightbox */}
          {lightboxSrc && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
              onClick={() => setLightboxSrc(null)}
            >
              <img
                src={lightboxSrc}
                alt="Full view"
                className="max-w-[95vw] max-h-[95vh] object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailPage;
