import { motion } from "motion/react";
import { Award, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function AchievementsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Achievements
        </h1>
        <p className="text-xl text-[#a0a0b8]"></p>
      </motion.div>

      
      <div className="relative">
        
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f5ff] via-[#8b5cf6] to-[#ff0080]" />

        <div className="space-y-8">
          {portfolioData.achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              className="relative pl-20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              
              <div className="absolute left-6 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-[#00f5ff] to-[#8b5cf6] flex items-center justify-center">
                <div className="w-2 h-2 bg-[#0a0a0f] rounded-full" />
              </div>

              
              <motion.div
                className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-6 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300"
                whileHover={{ x: 10, y: -5 }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00f5ff]/20 to-[#8b5cf6]/20 flex items-center justify-center text-[#00f5ff]">
                      <Award size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#e8e8f0] mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-[#00f5ff] font-medium">{achievement.organization}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#6b6b88] text-sm whitespace-nowrap">
                    <Calendar size={16} />
                    <span>{achievement.year}</span>
                  </div>
                </div>
                <p className="text-[#a0a0b8] leading-relaxed">{achievement.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
