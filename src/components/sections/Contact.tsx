import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="bg-primary p-12 lg:p-16 text-primary-foreground flex flex-col justify-between">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's build the future together</h2>
                <p className="text-lg text-primary-foreground/80 mb-12">
                  Have a hardware idea or need manufacturing support? Reach out to our 
                  engineering team in Addis Ababa.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Mail className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm font-medium opacity-70">Email Us</p>
                      <p className="text-xl font-bold">contact@addistech.et</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Phone className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm font-medium opacity-70">Call Us</p>
                      <p className="text-xl font-bold">+251 911 000 000</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <MapPin className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm font-medium opacity-70">Visit Us</p>
                      <p className="text-xl font-bold">Bole, Addis Ababa, Ethiopia</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-12 border-t border-white/10">
                <p className="text-sm opacity-60">© 2024 Addis Tech Group. All rights reserved.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-12 lg:p-16">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">First Name</label>
                    <Input placeholder="John" className="h-12 border-zinc-200 dark:border-zinc-800" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Last Name</label>
                    <Input placeholder="Doe" className="h-12 border-zinc-200 dark:border-zinc-800" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold">Email Address</label>
                  <Input type="email" placeholder="john@company.com" className="h-12 border-zinc-200 dark:border-zinc-800" required />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold">Inquiry Type</label>
                  <select className="w-full h-12 rounded-md border border-zinc-200 dark:border-zinc-800 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Hardware Design</option>
                    <option>PCB Fabrication</option>
                    <option>Product Assembly</option>
                    <option>Training Program</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold">Message</label>
                  <Textarea 
                    placeholder="Tell us about your project..." 
                    className="min-h-[150px] border-zinc-200 dark:border-zinc-800" 
                    required 
                  />
                </div>

                <Button type="submit" className="w-full h-14 text-lg rounded-xl">
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;