import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Video, Lock, Wifi, Droplet, Zap, Activity, Ear } from "lucide-react";

const products = {
  addisThings: {
    title: "AddisThings (IoT Platform)",
    description: "Centralized IoT system for intelligent monitoring and automation.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/product-addisthings-hub-c9b7cee3-1775472477849.webp",
    devices: [
      { name: "AddisLight", icon: <Lightbulb className="h-6 w-6" />, desc: "Smart Lighting Control" },
      { name: "AddisCam", icon: <Video className="h-6 w-6" />, desc: "Integrated Camera System" },
      { name: "AddisLock", icon: <Lock className="h-6 w-6" />, desc: "Smart Access Control" },
      { name: "AddisRouter", icon: <Wifi className="h-6 w-6" />, desc: "High-Performance Network" },
      { name: "WaterMeter", icon: <Droplet className="h-6 w-6" />, desc: "Smart Utility Monitoring" },
      { name: "PowerMeter", icon: <Zap className="h-6 w-6" />, desc: "Real-time Energy Tracking" },
    ]
  },
  addisMedical: {
    title: "Addis Medical",
    description: "Advanced healthcare hardware solutions for diagnostics and assistance.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d961481b-4e18-4e3b-b118-4a2ab2b2d61a/product-medical-hearing-aid-6b2dc657-1775472477384.webp",
    devices: [
      { name: "Hearing Aid", icon: <Ear className="h-6 w-6" />, desc: "Digital Personal Sound Amp" },
      { name: "AudioMeter", icon: <Activity className="h-6 w-6" />, desc: "Clinical Audio Testing" },
    ]
  }
};

const Products = () => {
  return (
    <section id="products" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Innovative Products
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Scalable, locally-engineered hardware solutions for IoT and Healthcare.
          </motion.p>
        </div>

        <Tabs defaultValue="addisThings" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 h-14 p-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <TabsTrigger value="addisThings" className="rounded-full text-base data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm">
                AddisThings
              </TabsTrigger>
              <TabsTrigger value="addisMedical" className="rounded-full text-base data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm">
                Addis Medical
              </TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <TabsContent value="addisThings">
              <ProductContent product={products.addisThings} />
            </TabsContent>
            <TabsContent value="addisMedical">
              <ProductContent product={products.addisMedical} />
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>
    </section>
  );
};

const ProductContent = ({ product }: { product: any }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
  >
    <div className="relative group overflow-hidden rounded-3xl shadow-2xl">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-8 left-8">
        <h3 className="text-3xl font-bold text-white mb-2">{product.title}</h3>
        <p className="text-zinc-200">{product.description}</p>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {product.devices.map((device: any, idx: number) => (
        <motion.div
          key={device.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <Card className="group hover:bg-primary transition-all duration-300 border-none bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4 group-hover:text-white">
              <div className="p-3 bg-white dark:bg-zinc-800 rounded-xl text-primary shadow-sm">
                {device.icon}
              </div>
              <div>
                <h4 className="font-bold text-lg">{device.name}</h4>
                <p className="text-sm opacity-80">{device.desc}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default Products;