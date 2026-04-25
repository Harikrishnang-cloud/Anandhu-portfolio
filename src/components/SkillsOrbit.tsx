"use client";

import { motion } from "framer-motion";
import React from "react";

const innerSkills = ["Vulkan", "OpenGL", "Git"];
const outerSkills = ["WinDbg", "GPUView", "WPA", "DirectX 11/12"];

export default function SkillsGrid() {
  const allSkills = [...innerSkills, ...outerSkills];

  return (
    <section id="skills" className="py-24 max-w-4xl mx-auto px-6 border-t border-gray-100">
      <div className="flex flex-col md:flex-row gap-16 items-start">
        <div className="md:w-1/3">
          <h2 className="text-sm uppercase tracking-widest font-semibold text-secondary">Expertise</h2>
        </div>
        <div className="md:w-2/3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-12">
            {allSkills.map((skill) => (
              <div key={skill} className="group">
                <span className="text-sm font-medium text-secondary group-hover:text-primary transition-colors cursor-default whitespace-nowrap">
                  {skill}
                </span>
                <div className="mt-1 h-[1px] w-4 bg-gray-100 group-hover:w-full group-hover:bg-gray-300 transition-all"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
