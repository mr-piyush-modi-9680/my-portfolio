import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio-data";
import { Filter, X } from "lucide-react";
import { ImageWithFallback } from "@/app/components/ImageFallBack/ImageWithFallback";

type Category = "All" | "AI" | "Data Science" | "DBMS";

export function CertificationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedCert, setSelectedCert] = useState<typeof portfolioData.certifications[0] | null>(null);

  const categories: Category[] = ["All", "AI", "Data Science", "DBMS"];

  const filteredCertifications = selectedCategory === "All" 
    ? portfolioData.certifications 
    : portfolioData.certifications.filter(cert => cert.category === selectedCategory);

  return (
    <div className="space-y-8">
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Certifications
        </h1>
        <p className="text-[#a0a0b8] text-lg">
          Certification Courses 
        </p>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-[#12121a]/80 backdrop-blur-xl border border-[rgba(139,92,246,0.2)] rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-[#00f5ff]" />
          <h2 className="text-lg font-semibold">Filter by Category</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-[#00f5ff]/20 to-[#8b5cf6]/20 text-[#00f5ff] border border-[#00f5ff]/50"
                  : "bg-[#1a1a28] text-[#a0a0b8] hover:text-[#e8e8f0] hover:bg-[#1a1a28]/80 border border-transparent"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredCertifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 0 30px rgba(0, 245, 255, 0.3)"
              }}
              onClick={() => setSelectedCert(cert)}
              className="bg-[#12121a]/80 backdrop-blur-xl border border-[rgba(139,92,246,0.2)] rounded-xl overflow-hidden cursor-pointer hover:border-[#00f5ff]/50 transition-all duration-300 group"
            >
              
              <div className="relative h-48 overflow-hidden bg-[#1a1a28]">
                <ImageWithFallback
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent opacity-60" />
                
                
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#00f5ff]/20 backdrop-blur-md border border-[#00f5ff]/30 text-[#00f5ff] text-xs font-semibold">
                  {cert.category}
                </div>
              </div>

              
              <div className="p-5 space-y-3">
                <h3 className="font-semibold text-lg text-[#e8e8f0] group-hover:text-[#00f5ff] transition-colors duration-200">
                  {cert.title}
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#a0a0b8]">{cert.issuer}</span>
                  <span className="text-[#8b5cf6] font-semibold">{cert.year}</span>
                </div>
                <div className="pt-2 border-t border-[rgba(139,92,246,0.2)] text-center">
                  <span className="text-[#00f5ff] text-sm group-hover:underline">
                    Click to view
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      
      {filteredCertifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-[#a0a0b8] text-lg">No certifications found in this category.</p>
        </motion.div>
      )}

      
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12121a]/90 backdrop-blur-xl border border-[rgba(139,92,246,0.3)] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            >
              
              <div className="flex items-center justify-between p-6 border-b border-[rgba(139,92,246,0.2)]">
                <div>
                  <h2 className="text-2xl font-bold text-[#e8e8f0] mb-1">
                    {selectedCert.title}
                  </h2>
                  <p className="text-[#a0a0b8]">{selectedCert.issuer}</p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-10 h-10 rounded-lg bg-[#1a1a28] flex items-center justify-center text-[#a0a0b8] hover:text-[#ff0080] hover:bg-[#ff0080]/10 transition-all duration-200"
                >
                  <X size={24} />
                </button>
              </div>

              
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-4 py-2 rounded-full bg-[#00f5ff]/20 backdrop-blur-md border border-[#00f5ff]/30 text-[#00f5ff] text-sm font-semibold">
                    {selectedCert.category}
                  </span>
                  <span className="text-[#8b5cf6] font-semibold">
                    Year: {selectedCert.year}
                  </span>
                </div>

                
                <div className="relative rounded-xl overflow-hidden border border-[rgba(139,92,246,0.2)] shadow-lg">
                  <ImageWithFallback
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
