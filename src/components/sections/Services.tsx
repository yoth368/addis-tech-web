import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Zap, Layers, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Design",
    icon: <Cpu className="h-10 w-10 text-primary" />,
    description: "PCB design, schematic, embedded systems, production-ready layouts.",
    example: {
      name: "Sabean Water Meter",
      description: "Compact, battery-powered, scalable water meter PCB design.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/service-design-sabean-e18d9119-1775472478565.webp"
    },
    features: ["Advanced Schematics", "Multilayer PCB", "Firmware Dev", "Prototyping"]
  },
  {
    title: "Fabrication",
    icon: <Zap className="h-10 w-10 text-primary" />,
    description: "Support for PCB manufacturing, Gerber preparation, and production coordination.",
    example: null,
    features: ["Gerber Validation", "Material Sourcing", "Quality Control", "Scale-up Support"]
  },
  {
    title: "Assembly",
    icon: <Layers className="h-10 w-10 text-primary" />,
    description: "Electronics assembly and system-level integration with high precision.",
    example: {
      name: "AutoBell Manufacturing",
      description: "Full system-level integration and automated assembly solutions.",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/service-assembly-autobell-55fd1c28-1775472479113.webp"
    },
    features: ["SMT Assembly", "Testing & Calibration", "Full System Builds", "Final Packaging"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Core Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            End-to-end hardware engineering solutions from concept to mass production.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden bg-white dark:bg-zinc-900">
                <CardHeader className="pb-4">
                  <div className="mb-4 transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {service.example && (
                    <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Case Example</p>
                      <div className="relative rounded-lg overflow-hidden aspect-video group-hover:shadow-md transition-all">
                        <img 
                          src={service.example.image} 
                          alt={service.example.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-3 text-white">
                          <p className="font-bold text-sm">{service.example.name}</p>
                          <p className="text-[10px] opacity-80">{service.example.description}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;