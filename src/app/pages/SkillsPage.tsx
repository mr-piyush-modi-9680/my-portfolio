import { motion } from "motion/react";
import { Code, Layers, Brain, Database, Wrench, BookOpen } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const skillCategories = [
  {
    name: "Languages",
    icon: Code,
    skills: portfolioData.skills.languages,
    gradient: "from-[#00f5ff] to-[#3b82f6]",
  },
  {
    name: "Frameworks",
    icon: Layers,
    skills: portfolioData.skills.frameworks,
    gradient: "from-[#3b82f6] to-[#8b5cf6]",
  },
  {
    name: "AI/ML",
    icon: Brain,
    skills: portfolioData.skills.aiml,
    gradient: "from-[#8b5cf6] to-[#ff0080]",
  },
  {
    name: "Data",
    icon: Database,
    skills: portfolioData.skills.data,
    gradient: "from-[#ff0080] to-[#00f5ff]",
  },
  {
    name: "Database",
    icon: Database,
    skills: portfolioData.skills.database,
    gradient: "from-[#00f5ff] to-[#10b981]",
  },
  {
    name: "Tools",
    icon: Wrench,
    skills: portfolioData.skills.tools,
    gradient: "from-[#10b981] to-[#3b82f6]",
  },
  {
    name: "Core CS",
    icon: BookOpen,
    skills: portfolioData.skills.coreCS,
    gradient: "from-[#3b82f6] to-[#00f5ff]",
  },
];

export function SkillsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Skills & Expertise
        </h1>
        <p className="text-xl text-[#a0a0b8]">
          Technical proficiency across various domains
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-6 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.gradient} p-0.5 flex items-center justify-center`}
                >
                  <div className="w-full h-full bg-[#12121a] rounded-lg flex items-center justify-center text-[#00f5ff]">
                    <Icon size={24} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#e8e8f0]">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 bg-[#1a1a28] rounded-lg text-[#a0a0b8] border border-[rgba(139,92,246,0.1)] hover:border-[#00f5ff]/50 hover:text-[#00f5ff] transition-all duration-200 cursor-default"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
