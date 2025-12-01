import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import whatlogo from "../assets/whatapp-logo.png"
const WhatsAppButton = () => {
  const handleClick = () => {
    window.open("https://wa.me/15551234567?text=Hello! I'd like to book an appointment.", "_blank");
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-20 h-20 md:w-16 md:h-16 hover:bg-[#fff] rounded-full shadow-lg flex items-center justify-center pulse-glow transition-colors"
      aria-label="Chat on WhatsApp"
    >
      <img src={whatlogo} className="w-26 h-26 md:w-16 md:h-16 text-white" />
    </motion.button>
  );
};

export default WhatsAppButton;
