import React from "react";
import { motion } from "framer-motion";
import { Info, Target, Eye, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">About Addis Tech Group</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Addis Tech Group is an Ethiopian deep-tech company focused on PCB design, 
              embedded systems, and IoT solutions. We are dedicated to creating indigenous 
              technology that solves local problems while competing globally.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "PCB Design", icon: <ShieldCheck /> },
                { label: "Embedded Firmware", icon: <ShieldCheck /> },
                { label: "Hardware Prototyping", icon: <ShieldCheck /> },
                { label: "IoT Integration", icon: <ShieldCheck /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 text-primary">{item.icon}</div>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-muted-foreground">
                Strengthen Ethiopia’s hardware innovation ecosystem by providing world-class 
                engineering services and creating impactful local products.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-10 w-10 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-muted-foreground">
                Become a leading African hardware and IoT company, recognized for excellence 
                in engineering and technological sovereignty.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;