import { motion } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner";

export function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }

    if (!formData.subject.trim()) {
      toast.error("Please enter a subject");
      return false;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter your message");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "piyushmodi3636@gmail.com"
        },
        PUBLIC_KEY
      );

      toast.success("Message sent successfully!", {
        icon: <CheckCircle2 className="text-[#00f5ff]" />
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message. Please try again.", {
        icon: <AlertCircle className="text-[#ff0080]" />
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="text-[#a0a0b8] mt-2">
          Have a question or want to work together?
        </p>
      </motion.div>

      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#12121a]/80 border border-[rgba(139,92,246,0.2)] rounded-2xl p-8 shadow-2xl"
      >
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="flex gap-2 items-center text-[#e8e8f0]">
              <User size={18} className="text-[#00f5ff]" />
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 bg-[#1a1a28] rounded-lg border border-[rgba(139,92,246,0.2)]"
            />
          </div>

          
          <div>
            <label className="flex gap-2 items-center text-[#e8e8f0]">
              <Mail size={18} className="text-[#00f5ff]" />
              Email
            </label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 bg-[#1a1a28] rounded-lg border border-[rgba(139,92,246,0.2)]"
            />
          </div>

          
          <div>
            <label className="flex gap-2 items-center text-[#e8e8f0]">
              <MessageSquare size={18} className="text-[#00f5ff]" />
              Subject
            </label>
            <input
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 bg-[#1a1a28] rounded-lg border border-[rgba(139,92,246,0.2)]"
            />
          </div>

          
          <div>
            <label className="flex gap-2 items-center text-[#e8e8f0]">
              <MessageSquare size={18} className="text-[#00f5ff]" />
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 bg-[#1a1a28] rounded-lg border border-[rgba(139,92,246,0.2)]"
            />
          </div>

          
          <button
            disabled={isLoading}
            className="w-full py-4 bg-gradient-to-r from-[#00f5ff] to-[#8b5cf6] rounded-lg text-white font-semibold flex justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send /> Send Message
              </>
            )}
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-[#12121a]/80 backdrop-blur-xl border border-[rgba(139,92,246,0.2)] rounded-2xl p-8 text-center"
      >
        <h2 className="text-xl font-semibold mb-4 text-[#e8e8f0]">
          Or reach me directly at
        </h2>
        <a 
          href="mailto:piyush.sahu@example.com"
          className="inline-flex items-center gap-2 text-[#00f5ff] hover:text-[#ff0080] transition-colors duration-200 text-lg font-medium"
        >
          <Mail size={24} />
          piyushmodi3636@gmail.com
        </a>
      </motion.div>
    </div>
  );
}
