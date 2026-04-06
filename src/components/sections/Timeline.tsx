import React from "react";
import { motion } from "framer-motion";

const timelineData = [
  { year: "2020", title: "Inception", description: "Addis Tech Group founded with a vision for local hardware." },
  { year: "2021", title: "First Patent", description: "Successfully developed the Sabean Water Meter prototype." },
  { year: "2022", title: "AddisThings Launch", description: "Release of our centralized IoT platform for industrial use." },
  { year: "2023", title: "Addis Medical Division", description: "Expanding into healthcare with digital hearing aids." },
  { year: "2024", title: "Scale Up", description: "Opening our state-of-the-art assembly facility in Addis Ababa." },
];

const Timeline = () => {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-20">Our Journey</h2>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-primary/20 hidden md:block" />

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center justify-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-lg border border-zinc-100 dark:border-zinc-800">
                    <span className="text-primary font-bold text-xl mb-2 block">{item.year}</span>
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="h-6 w-6 rounded-full bg-primary border-4 border-white dark:border-zinc-950 shadow-xl" />
                </div>

                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;