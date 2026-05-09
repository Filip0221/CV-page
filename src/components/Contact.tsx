import { motion } from "motion/react";
import { Mail, Phone, Linkedin } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function Contact() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      labelKey: "contact.email",
      value: "filipskup@icloud.com",
      href: "mailto:filipskup@icloud.com",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Phone,
      labelKey: "contact.phone",
      value: "+48 502 117 081",
      href: "tel:+48502117081",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Linkedin,
      labelKey: "contact.linkedin",
      value: "linkedin.com/in/filip-skup-dev",
      href: "https://www.linkedin.com/in/filip-skup-dev/",
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              {t("contact.title")}
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t("contact.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.labelKey === "contact.linkedin" ? "_blank" : undefined}
              rel={item.labelKey === "contact.linkedin" ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-300`} />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all h-full flex flex-col items-center justify-center text-center">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} p-0.5 mb-6`}>
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                    <item.icon className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-xl mb-3 text-gray-300">{t(item.labelKey)}</h3>
                <p className="text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all break-all">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-gray-500"
        >
          <p>{t("contact.footer")}</p>
        </motion.div>
      </div>
    </section>
  );
}