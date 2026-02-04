import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function AboutPage() {
  const { profile } = portfolioData;

  return (
    <div className="space-y-8">
      
      <motion.div
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#12121a] to-[#1a1a28] p-8 border border-[rgba(139,92,246,0.2)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#00f5ff] via-[#8b5cf6] to-[#ff0080] bg-clip-text text-transparent">
              {profile.name}
            </h1>
            <p className="text-2xl text-[#a0a0b8] mb-2">{profile.role}</p>
            <div className="flex items-center gap-2 text-[#6b6b88]">
              <MapPin size={18} />
              <span>{profile.location}</span>
            </div>
          </motion.div>

          
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f5ff]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-[#ff0080]/5 rounded-full blur-3xl" />
        </div>
      </motion.div>

      
      <motion.div
        className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl p-8 border border-[rgba(139,92,246,0.2)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
          <span className="text-[#00f5ff]">About</span>
          <span className="text-[#a0a0b8]">Me</span>
        </h2>
        <p className="text-[#a0a0b8] leading-relaxed text-lg">{profile.summary}</p>
      </motion.div>

      
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <ContactCard
          icon={<Mail size={24} />}
          label="Email"
          value={profile.contact.email}
          href={`mailto:${profile.contact.email}`}
          gradient="from-[#00f5ff] to-[#3b82f6]"
        />
        <ContactCard
          icon={<Phone size={24} />}
          label="Phone"
          value={profile.contact.phone}
          href={`tel:${profile.contact.phone}`}
          gradient="from-[#8b5cf6] to-[#ff0080]"
        />
        <ContactCard
          icon={<MapPin size={24} />}
          label="Location"
          value={profile.location}
          gradient="from-[#ff0080] to-[#00f5ff]"
        />
      </motion.div>
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  gradient,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  gradient: string;
}) {
  const content = (
    <>
      <div
        className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} p-0.5 flex items-center justify-center mb-4`}
      >
        <div className="w-full h-full bg-[#12121a] rounded-lg flex items-center justify-center text-[#00f5ff]">
          {icon}
        </div>
      </div>
      <p className="text-sm text-[#6b6b88] mb-1">{label}</p>
      <p className="text-[#e8e8f0] font-medium">{value}</p>
    </>
  );

  const classes =
    "bg-[#12121a]/50 backdrop-blur-sm rounded-xl p-6 border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300 hover:transform hover:-translate-y-1";

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return <div className={classes}>{content}</div>;
}
