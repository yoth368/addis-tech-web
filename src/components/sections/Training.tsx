import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, GraduationCap, Code, CircuitBoard, Rocket } from "lucide-react";

const trainingFeatures = [
  { icon: <CircuitBoard className="h-6 w-6" />, text: "Embedded Systems Fundamentals" },
  { icon: <Code className="h-6 w-6" />, text: "IoT Architecture & Communication" },
  { icon: <Rocket className="h-6 w-6" />, text: "Real-world Engineering Projects" },
];

const Training = () => {
  return (
    <section id="training" className="py-24 bg-primary/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 px-4 py-1 text-sm bg-primary text-primary-foreground hover:bg-primary/90">
              Addis Training
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Building Ethiopia's Next Generation of Engineers
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Our ESP32 training program is designed to bridge the gap between academic theory 
              and industrial hardware development. We focus on hands-on skills that matter.
            </p>

            <div className="space-y-6 mb-10">
              {trainingFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    {feature.icon}
                  </div>
                  <span className="text-lg font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="rounded-full px-8 h-14 text-lg">
              Enroll in ESP32 Training
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Curriculum Overview</h3>
                  <p className="text-sm text-muted-foreground">Comprehensive 12-week program</p>
                </div>
              </div>

              <div className="space-y-4">
                {["ESP32 Core Architecture", "FreeRTOS Implementation", "Cloud IoT Integration", "Hardware Debugging Techniques"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 transition-colors hover:border-primary/30">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-center">
                <p className="italic text-muted-foreground">
                  "We don't just teach code; we teach how to build the machines of tomorrow."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { Badge } from "@/components/ui/badge";
export default Training;