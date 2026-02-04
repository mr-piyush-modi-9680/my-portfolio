import { motion, AnimatePresence } from "motion/react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Home, Wrench, Briefcase, Award, GraduationCap, Github, Linkedin, Menu, X, BadgeCheck, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

const navItems = [
  { path: "/", label: "About", icon: Home },
  { path: "/skills", label: "Skills", icon: Wrench },
  { path: "/projects", label: "Projects", icon: Briefcase },
  { path: "/achievements", label: "Achievements", icon: Award },
  { path: "/academics", label: "Academics", icon: GraduationCap },
  { path: "/certifications", label: "Certifications", icon: BadgeCheck },
  { path: "/contact", label: "Contact", icon: Mail },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e8e8f0] relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#12121a] to-[#1a1a28]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(139, 92, 246, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Animated glowing orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 hidden md:block"
          style={{
            background: "radial-gradient(circle, #00f5ff 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 hidden md:block"
          style={{
            background: "radial-gradient(circle, #ff0080 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Desktop Sidebar Navigation */}
        <motion.aside
          className="w-64 bg-[#12121a]/80 backdrop-blur-xl border-r border-[rgba(139,92,246,0.2)] fixed h-full overflow-y-auto hidden md:block"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="p-6">
            {/* Profile Header */}
            <motion.div
              className="mb-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-2xl font-bold mb-1 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
                {portfolioData.profile.name.split(" ")[0]}
              </h1>
              <p className="text-sm text-[#a0a0b8]">{portfolioData.profile.role}</p>
              <div className="mt-4 h-px bg-gradient-to-r from-[#00f5ff] to-transparent" />
            </motion.div>

            {/* Navigation Links */}
            <nav className="space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                          isActive
                            ? "bg-gradient-to-r from-[#00f5ff]/20 to-[#8b5cf6]/10 text-[#00f5ff] border border-[#00f5ff]/30"
                            : "text-[#a0a0b8] hover:text-[#e8e8f0] hover:bg-[#1a1a28]"
                        }`
                      }
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </NavLink>
                  </motion.div>
                );
              })}
            </nav>

            {/* Social Links */}
            <motion.div
              className="mt-8 pt-6 border-t border-[rgba(139,92,246,0.2)]"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex gap-4 justify-center">
                <a
                  href={portfolioData.profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#a0a0b8] hover:text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200 border border-transparent hover:border-[#00f5ff]/30"
                >
                  <Github size={20} />
                </a>
                <a
                  href={portfolioData.profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#a0a0b8] hover:text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200 border border-transparent hover:border-[#00f5ff]/30"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.aside>

        {/* Mobile Header */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#12121a]/90 backdrop-blur-xl border-b border-[rgba(139,92,246,0.2)]">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-bold bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
              {portfolioData.profile.name.split(" ")[0]}
            </h1>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden fixed inset-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <motion.div
                className="absolute top-16 left-0 right-0 p-6"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <nav className="space-y-2 mb-6">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-4 rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-gradient-to-r from-[#00f5ff]/20 to-[#8b5cf6]/10 text-[#00f5ff] border border-[#00f5ff]/30"
                              : "text-[#a0a0b8] hover:text-[#e8e8f0] hover:bg-[#1a1a28] border border-transparent"
                          }`
                        }
                      >
                        <Icon size={24} />
                        <span className="text-lg">{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
                <div className="flex gap-4 justify-center pt-6 border-t border-[rgba(139,92,246,0.2)]">
                  <a
                    href={portfolioData.profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#a0a0b8] hover:text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200"
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href={portfolioData.profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#a0a0b8] hover:text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all duration-200"
                  >
                    <Linkedin size={24} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}