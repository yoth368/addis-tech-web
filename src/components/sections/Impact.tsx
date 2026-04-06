import React from "react";
import { motion } from "framer-motion";
import { Factory, Users, BarChart3, Globe } from "lucide-react";

const impacts = [
  {
    title: "Import Substitution",
    description: "Reducing dependency on imported hardware by manufacturing high-quality electronics locally.",
    icon: <Factory className="h-12 w-12" />,
    color: "bg-blue-500"
  },
  {
    title: "Job Creation",
    description: "Creating high-skilled opportunities for Ethiopian engineers and technicians in the tech sector.",
    icon: <Users className="h-12 w-12" />,
    color: "bg-green-500"
  },
  {
    title: "Local Capacity",
    description: "Strengthening Ethiopia's internal engineering skills through intensive training and mentorship.",
    icon: <BarChart3 className="h-12 w-12" />,
    color: "bg-orange-500"
  },
  {
    title: "Industrial Digitization",
    description: "Driving Ethiopia's 4th Industrial Revolution with localized IoT and automation solutions.",
    icon: <Globe className="h-12 w-12" />,
    color: "bg-purple-500"
  }
];

const Impact = () => {
  return (
    <section className="py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Impact
          </motion.h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            We measure our success by the progress of our community and the growth of local industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group p-8 rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-primary/50 transition-all duration-300"
            >
              <div className={`mb-6 p-4 inline-block rounded-2xl ${item.color}/10 text-white group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.description}</p>
              
              {/* Animated accent line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full rounded-b-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;