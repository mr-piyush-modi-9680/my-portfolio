import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function AcademicsPage() {
  const { academics } = portfolioData;

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Academic Background
        </h1>
        <p className="text-xl text-[#a0a0b8]">Educational journey and qualifications</p>
      </motion.div>

      
      <motion.div
        className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-8 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        whileHover={{ y: -5 }}
      >
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00f5ff] to-[#8b5cf6] p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-[#12121a] rounded-xl flex items-center justify-center text-[#00f5ff]">
              <GraduationCap size={32} />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-[#e8e8f0] mb-2">{academics.degree}</h3>
            <p className="text-xl text-[#00f5ff] mb-1">{academics.institution}</p>
            <p className="text-[#6b6b88]">{academics.year}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#a0a0b8] text-lg">
          <Award size={20} className="text-[#00f5ff]" />
          <span>CGPA: {academics.cgpa}</span>
        </div>
      </motion.div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-6 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ y: -5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#ff0080] p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-[#12121a] rounded-lg flex items-center justify-center text-[#8b5cf6]">
                <BookOpen size={24} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-[#e8e8f0]">12th Grade</h3>
          </div>
          <p className="text-[#a0a0b8] mb-2">{academics.intermediate.board}</p>
          <div className="flex items-center justify-between">
            <span className="text-[#00f5ff] font-bold text-xl">{academics.intermediate.percentage}</span>
            <span className="text-[#6b6b88]">{academics.intermediate.year}</span>
          </div>
        </motion.div>

        <motion.div
          className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-6 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ y: -5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff0080] to-[#00f5ff] p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-[#12121a] rounded-lg flex items-center justify-center text-[#ff0080]">
                <BookOpen size={24} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-[#e8e8f0]">10th Grade</h3>
          </div>
          <p className="text-[#a0a0b8] mb-2">{academics.highSchool.board}</p>
          <div className="flex items-center justify-between">
            <span className="text-[#00f5ff] font-bold text-xl">{academics.highSchool.percentage}</span>
            <span className="text-[#6b6b88]">{academics.highSchool.year}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
