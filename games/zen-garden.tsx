"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const items = [
  { type: "rock", icon: "🪨" },
  { type: "flower", icon: "🌸" },
  { type: "tree", icon: "🌲" },
  { type: "bamboo", icon: "🎋" },
];

export function ZenGarden() {
  const [placedItems, setPlacedItems] = useState<
    Array<{
      type: string;
      icon: string;
      x: number;
      y: number;
    }>
  >([]);
  const [selectedItem, setSelectedItem] = useState(items[0]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPlacedItems([...placedItems, { ...selectedItem, x, y }]);
  };

  return (
    <div className="flex flex-col items-center space-y-8 p-6">
      {/* Item selector */}
      <div className="flex justify-center gap-6">
        {items.map((item) => (
          <motion.button
            key={item.type}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedItem(item)}
            className={`p-4 rounded-xl shadow-md transition-colors ${
              selectedItem.type === item.type
                ? "bg-primary/20 ring-2 ring-primary"
                : "bg-primary/5"
            }`}
          >
            <span className="text-3xl">{item.icon}</span>
          </motion.button>
        ))}
      </div>

      {/* Garden canvas */}
      <div
        onClick={handleCanvasClick}
        className="relative w-full max-w-3xl h-[450px] bg-gradient-to-b from-primary/10 to-primary/5 rounded-2xl cursor-pointer overflow-hidden shadow-inner border border-primary/10"
      >
        {placedItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            style={{
              position: "absolute",
              left: item.x - 16,
              top: item.y - 16,
            }}
            className="text-3xl drop-shadow"
          >
            {item.icon}
          </motion.div>
        ))}

        {/* Empty state helper */}
        {placedItems.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            <p className="text-sm">Click anywhere to place items in your Zen Garden 🌿</p>
          </div>
        )}
      </div>
    </div>
  );
}
