'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  number: string;
  label: string;
}

export function StatsCard({ number, label }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold mb-2">
        {number}
      </div>
      <div className="text-lg opacity-90">
        {label}
      </div>
    </motion.div>
  );
}
