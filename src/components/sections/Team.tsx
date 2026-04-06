import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";

const team = [
  {
    name: "Dawit Abraham",
    role: "CEO & Founder",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/team-member-1-73baa303-1775472478085.webp"
  },
  {
    name: "Selamawit Tekle",
    role: "Head of Hardware",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/team-member-2-e86f29f0-1775472478440.webp"
  },
  {
    name: "Abenezer Yosef",
    role: "Lead Embedded Engineer",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/team-member-3-011f5d30-1775472478936.webp"
  }
];

const Team = () => {
  return (
    <section className="py-24 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Meet Our Experts</h2>
          <p className="text-muted-foreground text-lg">The brilliant minds engineering Ethiopia's digital sovereignty.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-2xl">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-8">
                  <div className="flex gap-4">
                    <button className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                      <Linkedin className="h-5 w-5" />
                    </button>
                    <button className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                      <Twitter className="h-5 w-5" />
                    </button>
                    <button className="h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                      <Github className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;