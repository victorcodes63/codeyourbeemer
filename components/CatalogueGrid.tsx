"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const brands = ["All", "BMW", "Audi", "Mercedes", "VW"];

const products = [
  {
    id: 1,
    name: "Performance Exhaust System",
    brand: "BMW",
    price: "$1,299",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Exhaust",
  },
  {
    id: 2,
    name: "Carbon Fiber Intake",
    brand: "Audi",
    price: "$899",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Intake",
  },
  {
    id: 3,
    name: "ECU Tuning Module",
    brand: "Mercedes",
    price: "$1,599",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "ECU",
  },
  {
    id: 4,
    name: "Coilover Suspension Kit",
    brand: "VW",
    price: "$1,799",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Suspension",
  },
  {
    id: 5,
    name: "Turbo Upgrade Kit",
    brand: "BMW",
    price: "$3,499",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Turbo",
  },
  {
    id: 6,
    name: "Brake Upgrade Package",
    brand: "Audi",
    price: "$2,199",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Brakes",
  },
  {
    id: 7,
    name: "Intercooler System",
    brand: "Mercedes",
    price: "$1,899",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Cooling",
  },
  {
    id: 8,
    name: "Wheels & Tires Package",
    brand: "VW",
    price: "$2,499",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Wheels",
  },
  {
    id: 9,
    name: "Carbon Fiber Body Kit",
    brand: "BMW",
    price: "$4,999",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop",
    category: "Body",
  },
];

function ProductCard({ product }: { product: (typeof products)[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  const getBrandColor = (brand: string) => {
    switch (brand) {
      case "BMW":
        return "from-m-blue to-m-light-blue";
      case "Audi":
        return "from-m-red to-turbo-red";
      case "Mercedes":
        return "from-metallic-silver to-pearl-white";
      case "VW":
        return "from-m-light-blue to-cool-cyan";
      default:
        return "from-m-blue to-m-light-blue";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="glass-strong rounded-xl border-2 border-metallic-silver/30 hover:border-m-blue transition-all duration-300 overflow-hidden">
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-stealth-grey">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
          
          {/* Brand Badge */}
          <div className="absolute top-4 left-4">
            <div
              className={`px-3 py-1 rounded-lg bg-gradient-to-r ${getBrandColor(
                product.brand
              )} text-white text-xs font-bold`}
            >
              {product.brand}
            </div>
          </div>

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-carbon-black/80 to-transparent flex items-end p-4"
          >
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
              className="w-full px-4 py-2 bg-m-blue hover:bg-m-light-blue text-white font-medium rounded-lg transition-all duration-300"
            >
              View Details
            </motion.button>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-xs text-metallic-silver mb-2">{product.category}</div>
          <h3 className="text-xl font-bold text-pearl-white mb-2">{product.name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black text-m-blue">{product.price}</span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-4 py-2 border border-metallic-silver hover:border-m-blue text-metallic-silver hover:text-m-blue rounded-lg transition-all duration-300 text-sm font-medium"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CatalogueGrid() {
  const [selectedBrand, setSelectedBrand] = useState("All");

  const filteredProducts =
    selectedBrand === "All"
      ? products
      : products.filter((p) => p.brand === selectedBrand);

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-4 mb-12 justify-center">
        {brands.map((brand) => (
          <motion.button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              selectedBrand === brand
                ? "bg-m-blue text-white glow-blue"
                : "glass border border-metallic-silver/30 text-metallic-silver hover:border-m-blue hover:text-m-blue"
            }`}
          >
            {brand}
          </motion.button>
        ))}
      </div>

      {/* Products Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedBrand}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-xl text-metallic-silver">No products found for this brand.</p>
        </div>
      )}
    </div>
  );
}

