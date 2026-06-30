import React from "react";
import {
  Cpu,
  Trophy,
  Landmark,
  Briefcase,
  Film,
  HeartPulse,
  Atom,
  GraduationCap,
  Globe,
  Flag,
} from "lucide-react";
import { motion } from "motion/react";

interface CategoryMeta {
  name: string;
  gradient: string;
  icon: React.ComponentType<any>;
  description: string;
  itemCount: number;
}

const categories: CategoryMeta[] = [
  {
    name: "Technology",
    gradient: "from-red-500 via-rose-600 to-purple-600",
    icon: Cpu,
    description: "AI, Quantum computing & gadgets",
    itemCount: 4,
  },
  {
    name: "Sports",
    gradient: "from-red-500 via-orange-500 to-amber-500",
    icon: Trophy,
    description: "Championships & match updates",
    itemCount: 3,
  },
  {
    name: "Politics",
    gradient: "from-red-600 via-rose-800 to-slate-800",
    icon: Landmark,
    description: "National & global assemblies",
    itemCount: 2,
  },
  {
    name: "Business",
    gradient: "from-red-600 via-crimson-600 to-emerald-600",
    icon: Briefcase,
    description: "Finance, markets & rate decisions",
    itemCount: 3,
  },
  {
    name: "Entertainment",
    gradient: "from-red-500 via-pink-600 to-amber-500",
    icon: Film,
    description: "Cinema, celebrity & pop culture",
    itemCount: 2,
  },
  {
    name: "Health",
    gradient: "from-red-500 via-rose-500 to-teal-500",
    icon: HeartPulse,
    description: "Biotech breakthroughs & fitness",
    itemCount: 2,
  },
  {
    name: "Science",
    gradient: "from-red-600 via-purple-700 to-indigo-800",
    icon: Atom,
    description: "Space, exploration & marine life",
    itemCount: 3,
  },
  {
    name: "Education",
    gradient: "from-red-700 via-red-800 to-blue-900",
    icon: GraduationCap,
    description: "EdTech hubs & rural learning",
    itemCount: 2,
  },
];

interface CategoriesProps {
  onSelectCategory?: (category: string) => void;
  selectedCategory?: string;
}

export const Categories: React.FC<CategoriesProps> = ({
  onSelectCategory,
  selectedCategory,
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 14 } },
  };

  return (
    <section id="categories-section" className="py-10">
      <div className="flex flex-col mb-8">
        <span className="text-[11px] font-bold tracking-widest uppercase text-red-500 mb-1">
          Explore Topics
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold text-neutral-800 dark:text-neutral-100 tracking-tight">
          Browse News by Category
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4"
      >
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          const isSelected = selectedCategory === cat.name;

          return (
            <motion.button
              key={cat.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (onSelectCategory) {
                  onSelectCategory(isSelected ? "All" : cat.name);
                }
              }}
              className={`relative group flex flex-col items-center justify-center p-5 rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 text-center ${
                isSelected
                  ? "ring-2 ring-red-500 border-transparent shadow-xl shadow-red-500/10"
                  : "border-neutral-200/60 dark:border-neutral-800/60 bg-white/50 dark:bg-neutral-900/40 backdrop-blur-md shadow-md hover:shadow-xl hover:shadow-red-500/5"
              }`}
            >
              {/* Colored Glow Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              {/* Styled Icon Wrapper */}
              <div
                className={`p-3 rounded-xl mb-3 bg-gradient-to-br ${cat.gradient} text-white shadow-md shadow-red-500/10 group-hover:scale-110 transition-transform duration-300`}
              >
                <IconComponent className="w-5 h-5" />
              </div>

              {/* Category Name */}
              <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
                {cat.name}
              </h3>

              {/* Mini Item Count */}
              <p className="text-[9px] text-neutral-400 dark:text-neutral-500 mt-1 uppercase font-semibold">
                {cat.itemCount} stories
              </p>
            </motion.button>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Categories;
