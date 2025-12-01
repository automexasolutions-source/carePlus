import { motion } from "framer-motion";
import { Heart, Pill, Stethoscope, Activity, Plus, Syringe } from "lucide-react";

const FloatingIcons = () => {
  const icons = [
    { Icon: Heart, delay: 0, x: "10%", y: "20%" },
    { Icon: Pill, delay: 0.5, x: "80%", y: "15%" },
    { Icon: Stethoscope, delay: 1, x: "15%", y: "70%" },
    { Icon: Activity, delay: 1.5, x: "85%", y: "65%" },
    { Icon: Plus, delay: 2, x: "50%", y: "80%" },
    { Icon: Syringe, delay: 2.5, x: "90%", y: "40%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ left: x, top: y }}
          className="absolute"
        >
          <Icon className="w-8 h-8 md:w-12 md:h-12 text-primary" />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;
