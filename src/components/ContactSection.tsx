import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { ResumeDialog } from "@/components/ResumeDialog";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { socialLinks } from "@/data/contact";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-card/20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 text-gradient">Get in Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's collaborate on your next project or discuss opportunities
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full max-w-2xl space-y-8"
          >
            <motion.div
              variants={staggerItem}
              className="card-glass p-10 rounded-xl"
            >
              <h3 className="text-3xl font-bold mb-8 text-center text-gradient">Contact Information</h3>
              
              <div className="space-y-6 mb-10">
                <motion.div 
                  variants={staggerItem}
                  className="flex items-center gap-4 group"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a href="mailto:deepam02goyal@gmail.com" className="text-lg font-semibold hover:text-primary transition-colors">
                      deepam02goyal@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  variants={staggerItem}
                  className="flex items-center gap-4 group"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <MapPin className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-lg font-semibold">New Delhi, India</p>
                  </div>
                </motion.div>
              </div>

              <motion.div 
                variants={staggerItem}
                className="pt-8 border-t border-border"
              >
                <p className="text-sm text-muted-foreground mb-6 text-center">Follow me on</p>
                <div className="flex gap-4 justify-center mb-8">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 card-glass rounded-lg flex items-center justify-center hover-glow group"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <social.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform" />
                    </motion.a>
                  ))}
                </div>

                <motion.div 
                  variants={staggerItem}
                  className="flex justify-center"
                >
                  <ResumeDialog />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16 pt-8 border-t border-border"
        >
          <p className="text-muted-foreground">
            © 2024 Deepam Goyal. Built with React, Three.js, and lots of ☕
          </p>
        </motion.div>
      </div>
    </section>
  );
};
