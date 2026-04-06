import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    text: "AddisTech's Sabean Water Meter has revolutionized how we manage utility billing. Their attention to hardware reliability is unmatched in the region.",
    name: "Dr. Elias Haile",
    role: "Director, Municipal Utilities",
    avatar: "EH"
  },
  {
    text: "Working with their PCB design team was a game-changer for our medical device prototype. They delivered international standard quality from Addis.",
    name: "Hanna Girma",
    role: "Founder, HealthTech Solutions",
    avatar: "HG"
  },
  {
    text: "Their ESP32 training program provided our team with practical skills that we couldn't find anywhere else. Highly recommended for hardware startups.",
    name: "Samuel Bekele",
    role: "CTO, AgroLink Ethiopia",
    avatar: "SB"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Client Testimonials</h2>
          <p className="text-muted-foreground text-lg">Trusted by industrial leaders and healthcare professionals across Ethiopia.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full border-none shadow-xl bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden">
                <CardContent className="p-10 relative">
                  <Quote className="absolute top-6 right-8 h-12 w-12 text-primary/5" />
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-lg italic text-muted-foreground mb-8 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;