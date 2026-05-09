import { motion } from "motion/react";
import { Code2, Palette, Rocket, Zap } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function About() {
  const { t } = useLanguage();

  const skills = [
    {
      icon: Code2,
      titleKey: "about.skill1.title",
      descriptionKey: "about.skill1.description",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Palette,
      titleKey: "about.skill2.title",
      descriptionKey: "about.skill2.description",
      color: "from-pink-500 to-orange-500",
    },
    {
      icon: Rocket,
      titleKey: "about.skill3.title",
      descriptionKey: "about.skill3.description",
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: Zap,
      titleKey: "about.skill4.title",
      descriptionKey: "about.skill4.description",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              {t("about.title")}
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t("about.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} p-0.5 mb-4`}>
                  <div className="w-full h-full bg-black rounded-xl flex items-center justify-center">
                    <skill.icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-xl mb-2">{t(skill.titleKey)}</h3>
                <p className="text-gray-400">{t(skill.descriptionKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-2xl p-8">
            <p className="text-gray-300 mb-4">
              "{t("about.quote")}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-purple-500" />
              <span className="text-sm text-gray-500">{t("about.philosophy")}</span>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-cyan-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}