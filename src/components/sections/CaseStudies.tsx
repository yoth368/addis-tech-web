import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

const studies = [
  {
    title: "Sabean Water Meter",
    before: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=800",
    after: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/service-design-sabean-e18d9119-1775472478565.webp",
    description: "Legacy mechanical meters vs. AddisTech Digital Smart Meter."
  },
  {
    title: "Industrial Control Unit",
    before: "https://images.unsplash.com/photo-1563770660941-20978e87081b?auto=format&fit=crop&q=80&w=800",
    after: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/service-assembly-autobell-55fd1c28-1775472479113.webp",
    description: "Wired manual panels vs. Wireless Integrated Control Systems."
  }
];

const CaseStudies = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent, rect: DOMRect) => {
    const position = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Case Studies: Before & After</h2>
          <p className="text-muted-foreground text-lg">Visualizing the transformation from legacy systems to modern hardware.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {studies.map((study, idx) => (
            <motion.div 
              key={study.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group"
            >
              <h3 className="text-2xl font-bold mb-4">{study.title}</h3>
              <div 
                className="relative aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none border border-zinc-200 dark:border-zinc-800 shadow-2xl"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget.getBoundingClientRect())}
              >
                {/* After Image */}
                <img src={study.after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
                
                {/* Before Image (Clipped) */}
                <div 
                  className="absolute inset-0 overflow-hidden" 
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img src={study.before} alt="Before" className="absolute inset-0 w-full h-[400px] object-cover max-w-none" style={{ width: '200%' }} />
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute inset-y-0 w-1 bg-white shadow-xl cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 bg-white rounded-full shadow-2xl flex items-center justify-center text-primary border-4 border-primary">
                    <MoveHorizontal className="h-6 w-6" />
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 text-white text-xs font-bold rounded-full backdrop-blur-md">Legacy System</div>
                <div className="absolute bottom-4 right-4 px-3 py-1 bg-primary/80 text-white text-xs font-bold rounded-full backdrop-blur-md">AddisTech</div>
              </div>
              <p className="mt-6 text-muted-foreground italic">{study.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;