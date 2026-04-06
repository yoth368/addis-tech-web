import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const features = [
  "PCB Schematic Design",
  "Multilayer Layout (Up to 16 layers)",
  "Component Sourcing",
  "Prototype Assembly",
  "Mass Production Coordination",
  "Hardware-Firmware Integration",
  "ISO Compliance Documentation",
  "Post-Production Testing",
];

const ComparisonTable = () => {
  return (
    <section className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Service Tiers Comparison</h2>
          <p className="text-muted-foreground text-lg">Choose the level of engineering support your project requires.</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl">
          <Table>
            <TableHeader className="bg-zinc-50 dark:bg-zinc-900">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[300px] text-lg font-bold py-6">Features</TableHead>
                <TableHead className="text-center text-lg font-bold py-6">Prototyping</TableHead>
                <TableHead className="text-center text-lg font-bold py-6 text-primary">Full Development</TableHead>
                <TableHead className="text-center text-lg font-bold py-6">Enterprise</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature, i) => (
                <TableRow key={feature} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <TableCell className="font-medium py-4">{feature}</TableCell>
                  <TableCell className="text-center">
                    {i < 4 ? <Check className="mx-auto h-5 w-5 text-green-500" /> : <X className="mx-auto h-5 w-5 text-zinc-300" />}
                  </TableCell>
                  <TableCell className="text-center bg-primary/5">
                    {i < 7 ? <Check className="mx-auto h-5 w-5 text-green-500" /> : <X className="mx-auto h-5 w-5 text-zinc-300" />}
                  </TableCell>
                  <TableCell className="text-center">
                    <Check className="mx-auto h-5 w-5 text-green-500" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;